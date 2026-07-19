# Smart CV 智能简历筛选平台

一个面向HR和面试官内部使用的简历筛选与面试排期系统，后端用FastAPI直接对接前端。简历打分、处理候选人回复以及面试排期这三个环节交给了一个LangGraph agent去处理，其余的注册登录、简历管理、岗位管理都是常规后端服务。

## 技术栈

| 层级 | 技术选型 |
|---|---|
| 前端 | Vue3 (TS) |
| 后端 | FastAPI（BFF）|
| Agent框架 | LangGraph |
| OCR | PaddleOCR，异步执行，结果存Redis |
| 大模型 | 用于简历整理、简历打分、判断候选人回复意图并最终形成结构化输出 |
| 数据库 | PostgreSQL，异步SQLAlchemy |
| 认证 | JWT双Token + 钉钉OAuth |
| 定时任务 | APScheduler (邮件机器人) |

## Agent设计

### State

```python
class State(BaseModel):
    raw_resume: str | None = None # OCR得到的原始简历文本，用于大模型整理简历
    candidate: CandidateSchema | None = None # 存储候选人的各种信息
    interviewer: StaffMemberSchema | None = None # 存储面试官的各种信息
    available_slot: tuple[datetime, datetime] | None = None # 存储当前安排的面试时间，会根据候选人回复调整
    reply: CandidateReplySchema | None = None # 模型分析候选人意图后决定回复给候选人的模板
```


### 图结构

```
START
  → s1_organize_resume
  → s2_score_candidate
  → r1_router（按分数路由）
      score ≥ 7  → s3_arrange_interview
      score < 7  → s3_reject_candidate → END

s3_arrange_interview
  → r2_router（按有无可用档期路由）
      有档期 → s4_organize_reply
      无档期 → s4_wait_for_slots → END

s4_organize_reply
  → r3_router（按候选人回复类型路由）
      CONFIRMED    → s5_confirm_interview → END
      RESCHEDULING → s5_reschedule_interview → r2_router（回到档期判断，重新走一遍）
      WITHDRAWN    → s5_terminate_interview → END
      其他/无效     → 回到 s4_organize_reply，重新整理回复
```

分数门槛（7分）直接写在路由函数里做判断，没有藏在大模型的prompt里让它自己判断及格线，这样及格线是可审计、可以随时调整的一个显式数字，不依赖大模型每次都稳定输出同一个标准。

候选人提出改期（`RESCHEDULING`）之后，流程会回到`r2_router`重新检查新时间是否有档期，而不是走一个单独的分支。排期这件事本质上就是检查时间是否可行，改期请求和第一次排期用的是同一套判断逻辑。

对于排期，agent会根据候选人的回复返回一个datetime区间，并且灵活处理了不同的候选人回复情况。比如候选人提出改期时可能只给时间下限、只给上限、上下限都给、或者完全不设限制。Agent针对这四种时间约束组合分别做了处理，比如如果候选人只给上限时，程序会自动将原提议时间+1天作为下限，避免候选人把已经被拒绝过的那个时间段又选回来。

### 邮件机器人与中断恢复

候选人邮件回复之后，由邮件机器人接手，先给候选人回一封确认收到的邮件，再把结构化的回复结果喂回被打断的图，让`r3_router`接着往下走：

```python
if reply.type == ReplyTypeEnum.CONFIRMED:
    await bot.reply(mail, text=settings.CONFIRMED_REPLY)
elif reply.type == ReplyTypeEnum.RESCHEDULING:
    await bot.reply(mail, text=settings.RESCHEDULING_REPLY)
elif reply.type == ReplyTypeEnum.WITHDRAWN:
    await bot.reply(mail, text=settings.WITHDRAWN_REPLY)
else:
    await bot.reply(mail, text=settings.INVALID_REPLY)
```

这里的关键是图在等待候选人回复的这段时间里，不是靠不断轮询邮箱来检测有没有新邮件，而是图直接挂起，等邮件机器人真的收到回复、解析出`reply.type`之后，再唤醒图从中断的地方继续跑。相比轮询，这样能让等回复这件事不占用任何计算资源，图可以同时给成百上千个候选人挂起等待，互不影响。

## 权限设计

整个系统分三种角色：普通员工、HR、超级用户。注册不对外开放，只有超级用户能发出邀请。邀请动作会给对方邮箱发一封带验证码的邮件，对方可以在注册页面输入邮箱和邀请码以及个人基本信息完成注册。这样设计是为了保证只有内部核实过的人能进系统，不需要额外再做一层人工审核注册申请的流程。

## 后端API结构

接口按三个模块划分：`staff`（员工与权限）、`position`（岗位）、`candidate`（候选人与简历，agent主要挂在这一块）。

### staff 模块

处理员工账号、权限、以及钉钉账号绑定：

- `login` / `update_token` —— 登录用JWT双Token机制，`update_token`负责用Refresh Token换新的Access Token
- `send_invitation` / `register` —— 前面提到的邀请注册流程
- `list` / `update_user_status` / `department_list` —— 员工列表与状态管理
- `dingtalk_auth/{id}` / `dingtalk_callback` —— 生成钉钉OAuth登录链接，回调时把钉钉账号绑定到当前系统账号上，后续agent要用某个面试官的身份去操作钉钉日历时，靠的就是这层绑定
- `dingtalk_account_detail` —— 查询绑定详情

### position 模块

岗位的增删查，没有特殊设计，`create_position` / `position_list` / `delete_position`。

### candidate 模块

这是简历从上传到进入agent流程之前，要经过的几个步骤：

1. `upload_resume` —— 上传简历
2. `parse_resume` —— 调用OCR开始解析（异步）
3. `get_parsed_resume/{resume_id}` —— 前端轮询Redis，拿OCR解析结果
4. `organize_resume` —— 拿到OCR结果后，调用大模型把简历整理成结构化的格式
5. `get_organized_resume/{resume_id}` —— 前端轮询Redis，拿整理后的结果
6. `create_candidate` —— **候选人记录在这一步才真正创建，前提是HR/面试官在前端看过整理后的简历、确认无误。** OCR和大模型整理都有出错的可能，如果简历一上传就直接建档，一旦识别或整理出了偏差，错误信息已经入库了；把创建这个动作推迟到人工确认之后，出错的代价会小很多

候选人建好之后，剩下的操作是：

- `resume_list` / `list` —— 简历和候选人列表
- `handle_application_with_ai` —— **后续的打分、排期、邮件往来全部由agent处理，这个接口就是触发agent的入口**
- `get_score/{candidate_id}` —— 查询agent给出的评分
- `get_interview/{candidate_id}` —— 查询agent安排好的面试信息（如有）
- `set_interview_result` —— 面试结果由员工手动录入，**agent不参与面试后的评价**，面试官对候选人的主观判断，不应该交给agent替代。由于面试结果直接决定候选人入职情况，人工设置面试结果也更加可靠
- `update_status` —— 更新候选人状态（比如入职、放弃等）
