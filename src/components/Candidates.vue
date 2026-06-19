<template>
    <div class="card">
        <div class="card-title">候选人列表</div>
        <div class="sub">刷新页面以获取最新候选人状态</div>

        <div class="list" v-if="candidateData.candidates?.length">
            <div v-for="item in candidateData.candidates" :key="item.id" class="item">
                <div class="info">
                    <div class="top-line">
                        <div class="name">{{ item.name }}</div>
                        <div class="meta">
                            {{ item.position.title }} · {{ item.email }}
                        </div>
                    </div>

                    <div class="score">
                        <span class="label">综合得分</span>
                        <span class="value">{{ item.score?.overall_score ? `${item.score?.overall_score}/10` : "暂无"
                        }}</span>
                        <span class="info-icon" @click="openDialog(item)">i</span>

                        <div class="tooltip">
                            <div>工作经验匹配度：{{ item.score?.work_experience_score ?? "暂无" }}</div>
                            <div>技术技能匹配度：{{ item.score?.technical_skills_score ?? "暂无" }}</div>
                            <div>软技能潜力：{{ item.score?.soft_skills_score ?? "暂无" }}</div>
                            <div>教育背景：{{ item.score?.education_background_score ?? "暂无" }}</div>
                            <div>项目经验匹配度：{{ item.score?.project_experience_score ?? "暂无" }}</div>

                            <div class="split"></div>

                            <div class="hover">总结：{{ item.score?.summary ?? "暂无" }}</div>
                            <div class="hover">优势：{{ item.score?.strengths ?? "暂无" }}</div>
                            <div class="hover">劣势：{{ item.score?.weaknesses ?? "暂无" }}</div>
                        </div>

                        <span class="label">｜</span>
                        <span class="label">状态 </span>
                        <span class="value" v-if="item.status == '已投递'">已投递</span>
                        <span class="value-completed" v-else-if="item.status == 'AI筛选失败'">初筛不通过</span>
                        <span class="value" v-else-if="item.status == 'AI筛选成功'">初筛通过</span>
                        <span class="value" v-else-if="item.status == '待面试'">待面试</span>
                        <span class="value-completed" v-else-if="item.status == '拒绝面试'">拒绝面试</span>
                        <span class="value" v-else-if="item.status == '待安排面试'">待安排面试</span>
                        <span class="value" v-else-if="item.status == '面试通过'">面试通过</span>
                        <span class="value-completed" v-else-if="item.status == '面试未通过'">面试不通过</span>
                        <span class="value-hired" v-else-if="item.status == '已入职'">已入职</span>
                        <span class="value-completed" v-else>放弃入职</span>
                        <span class="info-icon"
                            v-if="item.status == '待面试' || item.status == '面试通过' || item.status == '面试未通过'"
                            @click="onInterviewDetailClick(item)" @mouseenter="onInterviewDetailEnter(item.id)">i</span>
                        <div class="tooltip">
                            <div>面试官：{{ currentInterview?.interviewer.name ?? "待定" }}</div>
                            <div>面试时间：{{ currentInterview?.scheduled_at ?? "待定" }}</div>
                            <div class="hover" v-if="currentInterview?.result == 'PENDING'">面试结果：待定</div>
                            <div class="hover" v-else-if="currentInterview?.result == 'PASSED'">面试结果：已通过</div>
                            <div class="hover" v-else>面试结果：未通过</div>
                            <div class="split"></div>
                            <div class="hover">面试反馈：{{ currentInterview?.feedback || '暂无' }}</div>
                        </div>
                    </div>
                </div>
                <div>
                    <el-button class="ai-btn" @click="onUpdateStatusClick(item)">修改状态</el-button>
                    <el-button :disabled="buttonStore.buttonStatus[item.id]?.isDisabled" class="ai-btn"
                        @click="onAIScoreClick(item)"> {{ buttonStore.buttonStatus[item.id]?.name
                        }}</el-button>
                </div>
            </div>
        </div>
        <div v-else class="empty">暂无候选人，请先前往简历解析页面并创建候选人</div>
    </div>
    <el-dialog :close-on-click-modal="false" :close-on-press-escape="false" v-model="dialogVisible" title="候选人评分详情"
        width="560px" append-to-body style="border-radius: 12px;">
        <div v-if="currentItem" class="dialog">

            <div class="header">
                <div class="name">{{ currentItem.name }}</div>
                <div class="meta">{{ currentItem.position.title }}</div>
                <div class="score">综合得分 {{ currentItem.score?.overall_score ?? "暂无" }}</div>
            </div>

            <div class="divider"></div>

            <div class="grid">
                <div class="grid-item">
                    <div class="k">工作经验得分</div>
                    <div class="v">{{ currentItem.score?.work_experience_score ?? "暂无" }}</div>
                </div>
                <div class="grid-item">
                    <div class="k">技术实力得分</div>
                    <div class="v">{{ currentItem.score?.technical_skills_score ?? "暂无" }}</div>
                </div>
                <div class="grid-item">
                    <div class="k">软实力得分</div>
                    <div class="v">{{ currentItem.score?.soft_skills_score ?? "暂无" }}</div>
                </div>
                <div class="grid-item">
                    <div class="k">教育背景得分</div>
                    <div class="v">{{ currentItem.score?.education_background_score ?? "暂无" }}</div>
                </div>
                <div class="grid-item">
                    <div class="k">项目经验得分</div>
                    <div class="v">{{ currentItem.score?.project_experience_score ?? "暂无" }}</div>
                </div>
            </div>

            <div class="divider"></div>

            <div class="section">
                <div class="title">总结</div>
                <div class="text">{{ currentItem.score?.summary ?? "暂无" }}</div>
            </div>

            <div class="section">
                <div class="title">优势</div>
                <div class="text">{{ currentItem.score?.strengths ?? "暂无" }}</div>
            </div>

            <div class="section">
                <div class="title">劣势</div>
                <div class="text">{{ currentItem.score?.weaknesses ?? "暂无" }}</div>
            </div>

            <div class="section">
                <div class="title"> 原始候选人数据 </div>
                <div class="text" v-for="[k, v] in Object.entries(candidateKeys)" :key="k">{{ v }}：{{ currentItem[k as
                    keyof interfaces.CreateCandidateResponse] ??
                    "暂无" }}
                    <br><br>
                </div>
            </div>
        </div>
    </el-dialog>
    <el-dialog :close-on-click-modal="false" :close-on-press-escape="false" v-model="interviewVisible" title="候选人面试详情"
        width="560px" append-to-body style="border-radius: 12px;">
        <div class="dialog">

            <div class="header">
                <div class="name">{{ currentItem?.name }}</div>
                <div class="meta">{{ currentItem?.position.title }}</div>
            </div>

            <div class="divider"></div>

            <div class="section">
                <div class="title">面试官</div>
                <div class="text">{{ currentInterview?.interviewer.name ?? "待定" }}</div>
            </div>

            <div class="section">
                <div class="title">面试时间</div>
                <div class="text">{{ currentInterview?.scheduled_at ?? "待定" }}</div>
            </div>

            <div class="divider"></div>

            <div class="section">
                <div class="title">面试反馈</div>
                <div class="text">{{ currentInterview?.feedback ?? "暂无" }}</div>
            </div>
        </div>
        <template #footer>
            <el-button class="confirm-btn" @click="onSetResultClick">设定面试结果</el-button>
        </template>
    </el-dialog>
    <el-dialog title="设定面试结果" width="560px" append-to-body style="border-radius: 12px;" v-model="editVisible"
        :close-on-click-modal="false" :close-on-press-escape="false">
        <div class="interview-result-row">
            <div class="interview-result-label">面试结果</div>
            <el-select v-model="resultForm.result" placeholder="请选择面试结果">
                <el-option label="待定" value="PENDING" />
                <el-option label="已通过" value="PASSED" />
                <el-option label="未通过" value="FAILED" />
            </el-select>
        </div>
        <div class="interview-result-row">
            <div class="interview-result-label">面试反馈</div>
            <el-input v-model="resultForm.feedback" type="textarea" :rows="10" />
        </div>
        <template #footer>
            <el-button class="cancel-btn" @click="editVisible = false">取消</el-button>
            <el-button class="confirm-btn" @click="onSaveResult">保存</el-button>
        </template>
    </el-dialog>
    <el-dialog title="更新候选人状态" width="560px" append-to-body style="border-radius: 12px;" v-model="statusVisible"
        :close-on-click-modal="false" :close-on-press-escape="false">
        <div class="interview-result-row">
            <div class="interview-result-label">候选人状态</div>
            <el-select v-model="statusForm.status" placeholder="请选择状态">
                <el-option label="已入职" value="已入职" />
                <el-option label="放弃入职" value="已拒绝" />
            </el-select>
        </div>
        <template #footer>
            <el-button class="cancel-btn" @click="editVisible = false">取消</el-button>
            <el-button class="confirm-btn" @click="onSaveStatusClick">保存</el-button>
        </template>
    </el-dialog>
</template>

<script setup lang="ts">
    import { ref, onMounted, reactive } from "vue"
    import candidateRequest from "@/request/candidateRequest"
    import * as interfaces from "@/request/interfaces/candidateInterfaces"
    import { useButtonStore } from "@/stores/buttonStore"
    import type { GeneralResponse } from "@/request/interfaces/generalResponseInterface"
    import { ElMessage } from "element-plus"

    const statusForm = reactive<interfaces.UpdateCandidateStatusRequest>({
        candidate_id: "",
        status: "",
    })
    const statusVisible = ref(false)
    const candidateKeys: Partial<Record<(keyof interfaces.CreateCandidateResponse), string>> = {
        "name": "姓名",
        "gender": "性别",
        "birthday": "生日",
        "email": "邮箱",
        "tel": "电话",
        "work_experience": "工作经历",
        "project_experience": "项目经历",
        "skills": "拥有技能",
        "self_evaluation": "自我评价",
        "other_information": "其他信息",
        "education_background": "教育背景",
    }
    const buttonStore = useButtonStore()
    const currentItem = ref<interfaces.CreateCandidateResponse>()
    const currentInterview = ref<interfaces.GetInterviewResponse | null>(null)
    const interviewVisible = ref(false)
    const editVisible = ref(false)
    const interview = ref<interfaces.GetInterviewResponse | GeneralResponse | null>(null)

    const openDialog = (item: interfaces.CreateCandidateResponse) => {
        currentItem.value = item
        dialogVisible.value = true
    }

    const dialogVisible = ref(false)

    const candidateData = ref<interfaces.GetCandidateListResponse>({ "candidates": [] })

    const onInterviewDetailClick = async (item: interfaces.CreateCandidateResponse) => {
        interviewVisible.value = true
        currentItem.value = item
        const response = await candidateRequest.getInterview(item.id)
        if (!("result" in response)) {
            interview.value = response
        }
    }

    const resultForm = reactive<interfaces.SetInterviewResultRequest>({
        "interview_id": "",
        "candidate_id": "",
        "feedback": "",
        "result": "",
    })

    const onSetResultClick = async () => {
        editVisible.value = true
        resultForm.feedback = ""
        resultForm.result = ""
    }

    const onSaveResult = async () => {
        resultForm.candidate_id = currentItem.value!.id
        resultForm.interview_id = currentInterview.value!.id
        await candidateRequest.setInterviewResult(resultForm)
        editVisible.value = false
        candidateData.value = await candidateRequest.getCandidateList()
        ElMessage.success("面试结果设置成功！")
    }

    const onUpdateStatusClick = async (item: interfaces.CreateCandidateResponse) => {
        currentItem.value = item
        statusVisible.value = true
    }

    const onSaveStatusClick = async () => {
        statusForm.candidate_id = currentItem.value!.id
        await candidateRequest.updateCandidateStatus(statusForm)
        statusVisible.value = false
        candidateData.value = await candidateRequest.getCandidateList()
        ElMessage.success("候选人状态更新成功！")
    }

    onMounted(async () => {
        candidateData.value = await candidateRequest.getCandidateList()
        for (const candidate of candidateData.value.candidates ?? []) {
            if (!(candidate.id in buttonStore.buttonStatus)) {
                buttonStore.updateButtons(candidate.id, "AI评分", false)
            }
            const poll_score_response = await candidateRequest.getScore(candidate.id)
            if (!("result" in poll_score_response)) {
                candidate.score = poll_score_response
                buttonStore.updateButtons(candidate.id, "评分完成", true)
            }
        }
    })

    const onAIScoreClick = async (candidate: interfaces.CreateCandidateResponse) => {
        await candidateRequest.handleApplicationWithAI({ "candidate_id": candidate.id })
        buttonStore.updateButtons(candidate.id, "评分中", true)
        const timer = setInterval(async () => {
            const poll_score_response = await candidateRequest.getScore(candidate.id)
            console.log(poll_score_response)
            if (!("result" in poll_score_response)) {
                candidate.score = poll_score_response
                buttonStore.updateButtons(candidate.id, "评分完成", true)
                clearInterval(timer)
            }
        }, 2000);
    }

    const onInterviewDetailEnter = async (id: string) => {
        const response = await candidateRequest.getInterview(id)
        if ("interviewer_id" in response) {
            currentInterview.value = response
        }

    }
</script>

<style scoped>
    .card {
        width: 100%;
        height: 100%;
        background: rgba(255, 255, 255, 0.75);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(120, 190, 255, 0.25);
        border-radius: 12px;
        padding: 22px;
        display: flex;
        flex-direction: column;
    }

    .card-title {
        font-size: 15px;
        font-weight: 500;
        color: #0b4f7a;
        margin-bottom: 5px;
    }

    .list {
        flex: 1;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 14px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.6);
        border: 1px solid rgba(120, 190, 255, 0.15);
    }

    .info {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 6px;
    }

    .top-line {
        display: flex;
        align-items: center;
        gap: 10px;
    }

    .name {
        font-size: 14px;
        font-weight: 500;
        color: #0b4f7a;
        flex-shrink: 0
    }

    .meta {
        font-size: 12px;
        color: #6fa9c9;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .score {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        color: #2f86b8;
    }

    .value {
        font-weight: 600;
        color: #1f8fff;
        display: flex;
        align-items: center;
    }

    .value-completed {
        font-weight: 600;
        color: #a8a8a8;
    }

    .value-hired {
        font-weight: 600;
        color: #90dc69;
    }

    .label {
        color: #6fa9c9;
    }

    .info-icon {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 10px;
        border: 1px solid #7fcfff;
        color: #7fcfff;
        cursor: pointer;
        position: relative;
    }

    .tooltip {
        display: none;
        position: absolute;
        left: 0;
        top: 22px;
        width: 260px;
        padding: 10px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.95);
        border: 1px solid rgba(120, 190, 255, 0.25);
        box-shadow: 0 20px 40px rgba(0, 120, 200, 0.15);
        z-index: 10;
        font-size: 12px;
        color: #2f86b8;
        line-height: 1.6;
    }

    .info-icon:hover+.tooltip {
        display: block;
    }

    .split {
        margin: 8px 0;
        height: 1px;
        background: rgba(120, 190, 255, 0.2);
    }

    .section {
        margin-top: 4px;
    }

    .hover {
        margin-top: 4px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .ai-btn {
        height: 34px;
        padding: 0 14px;
        border: none;
        border-radius: 12px;
        background: linear-gradient(135deg, #4bb6ff, #1f8fff);
        color: #fff;
        cursor: pointer;
    }

    :deep(.el-dialog) {
        border-radius: 12px;
        overflow: hidden;
        background: rgba(255, 255, 255, 0.92);
        backdrop-filter: blur(20px);
    }

    :deep(.el-dialog__header) {
        padding: 16px 18px;
        border-bottom: 1px solid rgba(120, 190, 255, 0.2);
    }

    :deep(.el-dialog__title) {
        font-size: 14px;
        font-weight: 600;
        color: #0b4f7a;
    }

    :deep(.el-dialog__body) {
        padding: 18px;
    }

    :deep(.el-dialog) {
        border-radius: 12px;
        overflow: hidden;
        background: rgba(255, 255, 255, 0.92);
        backdrop-filter: blur(18px);
    }

    :deep(.el-dialog__title) {
        font-size: 14px;
        font-weight: 600;
        color: #0b4f7a;
    }

    :deep(.el-dialog__body) {
        padding: 18px 20px;
    }

    .dialog {
        font-size: 13px;
        color: #0b4f7a;
    }

    .header {
        display: flex;
        flex-direction: column;
        gap: 4px;
    }

    .name {
        font-size: 16px;
        font-weight: 600;
        color: #0b4f7a;
    }

    .meta {
        font-size: 12px;
        color: #6fa9c9;
    }

    .score {
        font-size: 12px;
        color: #1f8fff;
        margin-top: 2px;
    }

    .divider {
        height: 1px;
        background: rgba(120, 190, 255, 0.18);
        margin: 14px 0;
    }

    .grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
    }

    .grid-item {
        background: rgba(75, 182, 255, 0.06);
        border: 1px solid rgba(120, 190, 255, 0.18);
        border-radius: 12px;
        padding: 10px;
    }

    .k {
        font-size: 11px;
        color: #7aa6bf;
    }

    .v {
        font-size: 14px;
        font-weight: 600;
        color: #0b4f7a;
        margin-top: 4px;
    }

    .section {
        margin-top: 12px;
    }

    .title {
        font-size: 12px;
        color: #7aa6bf;
        margin-bottom: 6px;
    }

    .text {
        font-size: 13px;
        color: #0b4f7a;
        line-height: 1.6;
    }

    .empty {
        display: flex;
        width: 100%;
        height: 100%;
        padding: 40px 0;
        align-items: center;
        justify-content: center;
        color: #999;
        font-size: 14px;
    }

    .sub {
        font-size: small;
        margin-bottom: 10px;
    }

    .cancel-btn {
        height: 36px;
        padding: 0 14px;
        border: none;
        border-radius: 12px;
        background: rgba(120, 120, 120, 0.1);
        color: #666;
        margin-right: 8px;
        cursor: pointer;
    }

    .confirm-btn {
        height: 36px;
        padding: 0 14px;
        border: none;
        border-radius: 12px;
        background: linear-gradient(135deg, #4bb6ff, #1f8fff);
        color: #fff;
        cursor: pointer;
    }

    .interview-result-row {
        display: flex;
        flex-direction: column;
        gap: 6px;
    }

    .interview-result-label {
        margin-top: 10px;
        font-size: 12px;
        color: #6fa9c9;
    }

</style>