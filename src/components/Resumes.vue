<template>
  <div class="card">
    <div class="card-title">简历列表</div>

    <div class="list" v-if="resumes?.resumes?.length">
      <div v-for="resume in resumes.resumes" :key="resume!.id" class="resume">
        <div class="info">
          <div class="id">简历ID：{{ resume.id }}</div>
          <div class="meta">
            上传者：{{ resume.uploader.name }} ｜ {{ resume.uploader.email }} ｜ {{ resume.uploader.department.name }}
          </div>
        </div>

        <el-button class="parse-btn" @click="onParseClick(resume.id)"
          :disabled="Boolean(buttonStore.buttonStatus[resume.id]?.isDisabled)">{{
            buttonStore.buttonStatus[resume.id]?.name
          }}</el-button>
      </div>
    </div>
    <div class="list" v-else>
      <div class="empty">暂无简历，上传简历并解析后可创建候选人</div>
    </div>

    <el-upload :auto-upload="true" :show-file-list="false" :http-request="onUploadResume">
      <el-button class="upload-btn">上传简历</el-button>
    </el-upload>

    <el-dialog :close-on-click-modal="false" :close-on-press-escape="false" v-model="dialogVisible" title="简历解析结果"
      width="600px" append-to-body style="border-radius: 12px;">
      <div class="form">
        <div class="row">
          <div class="label">申请职位</div>
          <el-select v-model="form.position_id" placeholder="请选择职位">
            <el-option v-for="p in positions.positions" :label="p.title" :value="p.id" />
          </el-select>
        </div>

        <div class="row">
          <div class="label">姓名</div>
          <el-input v-model="(form.resume_data.name as string | null)" />
        </div>

        <div class="row">
          <div class="label">性别</div>
          <el-input v-model="(form.resume_data.gender as string | null)" />
        </div>

        <div class="row">
          <div class="label">生日</div>
          <el-input v-model="(form.resume_data.birthday as string | null)" />
        </div>

        <div class="row">
          <div class="label">邮箱</div>
          <el-input v-model="(form.resume_data.email as string | null)" />
        </div>

        <div class="row">
          <div class="label">电话</div>
          <el-input v-model="(form.resume_data.tel as string | null)" />
        </div>

        <div class="row">
          <div class="label">教育背景</div>
          <el-select v-model="form.resume_data.education_background" placeholder="请选择职位">
            <el-option v-for="d in ['大专', '学士', '硕士', '博士']" :label="d" :value="d" />
          </el-select>
          <el-input v-model="(form.resume_data.education_background as string | null)" />
        </div>
      </div>

      <div class="row">
        <div class="label">工作经验</div>
        <el-button class="add-btn" @click="onAddClick('工作经验')">新增工作经验</el-button>
        <div v-if="form.resume_data.work_experience?.length">
          <div v-for="(e, index) in form.resume_data.work_experience">
            <el-input type="textarea" :rows="10" v-model="(form.resume_data.work_experience as string[])[index]" />
          </div>
        </div>
      </div>

      <div class="row">
        <div class="label">项目经验</div>
        <el-button class="add-btn" @click="onAddClick('项目经验')">新增项目经验</el-button>
        <div v-if="form.resume_data.project_experience?.length">
          <div v-for="(e, index) in form.resume_data.project_experience">
            <el-input type="textarea" :rows="10" v-model="(form.resume_data.project_experience as string[])[index]" />
          </div>
        </div>
      </div>

      <div class="row">
        <div class="label">拥有技能</div>
        <el-button class="add-btn" @click="onAddClick('技能')">新增拥有技能</el-button>
        <div v-if="form.resume_data.skills?.length">
          <div v-for="(e, index) in form.resume_data.skills">
            <el-input type="textarea" :rows="4" v-model="(form.resume_data.skills as string[])[index]" />
          </div>
        </div>
      </div>

      <div class="row">
        <div class="label">自我评价</div>
        <el-input type="textarea" :rows="10" v-model="(form.resume_data.self_evaluation as string | null)" />
      </div>

      <div class="row">
        <div class="label">其他信息</div>
        <el-input type="textarea" :rows="10" v-model="(form.resume_data.other_information as string | null)" />
      </div>



      <template #footer>
        <button class="cancel-btn" @click="dialogVisible = false">取消</button>
        <button class="confirm-btn" @click="onSaveCandidateClick">创建候选人</button>
      </template>
      <el-dialog :close-on-click-modal="false" :close-on-press-escape="false" v-model="editVisible" :title=editorTitle
        append-to-body>
        <div class="row">
          <el-input type="textarea" :rows="10" v-model="addForm.content" />
        </div>
        <template #footer>
          <button class="cancel-btn" @click="editVisible = false">取消</button>
          <button class="confirm-btn" @click="onAddExpClick">确认添加</button>
        </template>
      </el-dialog>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
  import { reactive, ref, onMounted } from "vue"
  import * as interfaces from "@/request/interfaces/candidateInterfaces"
  import candidateRequest from "@/request/candidateRequest"
  import { useButtonStore } from "@/stores/buttonStore"
  import { ElButton, ElInput, ElMessage, ElSelect } from "element-plus"
  import positionRequest from "@/request/positionRequest"
  import type { Position } from "@/request/interfaces/positionInterfaces"

  const positions = ref<Record<"positions", Position[]>>({ "positions": [] })
  const editorTitle = ref("")
  const editingField = ref("")
  const editVisible = ref(false)
  const current_resume_id = ref("")
  const dialogVisible = ref(false)
  const buttonStore = useButtonStore()
  const resumes = ref<interfaces.GetResumeListResponse>({ "resumes": [] })
  const parsed_resume = ref<interfaces.GetParsedResumeResponse>({
    task_id: "",
    resume_id: "",
    status: "pending",
    result: ""
  })
  const organized_resume = ref<interfaces.GetOrganizedResumeResponse>({
    name: "",
    gender: "",
    birthday: "",
    email: "",
    tel: "",
    work_experience: [],
    project_experience: [],
    skills: [],
    self_evaluation: "",
    other_information: "",
    education_background: "",
  })

  const form = reactive<interfaces.CreateCandidateRequest>({
    position_id: "",
    resume_id: "",
    resume_data: {
      name: "",
      gender: "",
      birthday: "",
      email: "",
      tel: "",
      work_experience: [],
      project_experience: [],
      skills: [],
      self_evaluation: "",
      other_information: "",
      education_background: "",
    }
  })

  const addForm = reactive({
    content: ""
  })

  const onAddClick = (field: string) => {
    addForm.content = ""
    editVisible.value = true
    editingField.value = field
    editorTitle.value = `新增${field}`
  }

  const onAddExpClick = () => {
    editVisible.value = false
    if (editingField.value == "工作经验") {
      (form.resume_data.work_experience as string[] ?? []).push(addForm.content)
    }
    if (editingField.value == "项目经验") {
      (form.resume_data.project_experience as string[] ?? []).push(addForm.content)
    }
    if (editingField.value == "技能") {
      (form.resume_data.skills as string[] ?? []).push(addForm.content)
    }
    ElMessage.success("添加成功！")
  }


  const onParseClick = async (resume_id: string) => {
    current_resume_id.value = resume_id
    if (buttonStore.buttonStatus[resume_id]?.name == "智能解析") {
      buttonStore.updateButtons(resume_id, "解析中", true)
      await candidateRequest.parseResume({ resume_id })
      let isParsed = false
      const timer = setInterval(async () => {
        if (!isParsed) {
          const poll_parsed_response = await candidateRequest.getParsedResume(resume_id)
          if (poll_parsed_response.result != "pending") {
            isParsed = true
            parsed_resume.value = poll_parsed_response as interfaces.GetParsedResumeResponse
            buttonStore.updateButtons(resume_id, "整理中", true)
            await candidateRequest.organizeResume({ "raw_resume": parsed_resume.value.result!, "resume_id": resume_id })
          }
          return
        }
        const poll_organized_response = await candidateRequest.getOrganizedResume(resume_id)
        if (!("result" in poll_organized_response)) {
          organized_resume.value = poll_organized_response
          buttonStore.updateButtons(resume_id, "创建候选人", false)
          clearInterval(timer)
        }
      }, 2000);
    }

    if (buttonStore.buttonStatus[resume_id]?.name == "创建候选人") {
      dialogVisible.value = true
      getOrganizedResult(organized_resume.value, resume_id)
    }

  }

  const getOrganizedResult = async (resume: interfaces.GetOrganizedResumeResponse, resume_id: string) => {
    console.log(resume)
    form.position_id = ""
    form.resume_id = resume_id
    form.resume_data.name = resume.name
    form.resume_data.gender = resume.gender
    form.resume_data.birthday = resume.birthday
    form.resume_data.email = resume.email
    form.resume_data.tel = resume.tel
    form.resume_data.work_experience = (resume.work_experience ?? []).map(item => JSON.stringify(item, null, 2))
    form.resume_data.project_experience = (resume.project_experience ?? []).map(item => JSON.stringify(item, null, 2))
    form.resume_data.skills = (resume.skills ?? []).map(item => JSON.stringify(item, null, 2))
    form.resume_data.self_evaluation = resume.self_evaluation
    form.resume_data.other_information = resume.other_information
    form.resume_data.education_background = resume.education_background
  }

  const getResumeList = async () => {
    const response = await candidateRequest.getResuemeList()
    resumes.value = response
    if (response.resumes) {
      for (const resume of response.resumes) {
        if (!(resume.id in buttonStore.buttonStatus)) {
          buttonStore.updateButtons(resume.id, "智能解析", false)
        }
      }
    }
  }

  const onUploadResume = async (options: any) => {
    const file = options.file
    const formData = new FormData()
    formData.append("file", file)
    await candidateRequest.uploadResume(formData)
    ElMessage.success("上传成功！")
    await getResumeList()
  }

  const onSaveCandidateClick = async () => {
    try {
      form.resume_data.work_experience = form.resume_data.work_experience?.map(item => JSON.parse(item as string)) as Record<string, any>[]
    } catch (err) {
      ElMessage.error("工作经历板块格式有误，请检查无误后再提交！")
      return
    }
    try {
      form.resume_data.project_experience = form.resume_data.project_experience?.map(item => JSON.parse(item as string)) as Record<string, any>[]
    } catch (err) {
      ElMessage.error("项目经历板块格式有误，请检查无误后再提交！")
      return
    }
    try {
      form.resume_data.skills = form.resume_data.skills?.map(item => JSON.parse(item as string)) as Record<string, any>[]
    } catch (err) {
      ElMessage.error("技能板块格式有误，请检查无误后再提交！")
      return
    }

    form.resume_id = current_resume_id.value
    await candidateRequest.createCandidate(form)
    ElMessage.success("候选人创建成功！")
    await getResumeList()
    dialogVisible.value = false
  }

  onMounted(async () => {
    await getResumeList()
    positions.value = await positionRequest.getPositionList()
  })
</script>

<style scoped>
  .card {
    width: 100%;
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
    margin-bottom: 12px;
  }

  .list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .resume {
    display: flex;
    justify-content: space-between;
    padding: 14px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.6);
    border: 1px solid rgba(120, 190, 255, 0.15);
  }

  .id {
    font-size: 14px;
    font-weight: 500;
    color: #0b4f7a;
  }

  .meta {
    font-size: 12px;
    color: #6fa9c9;
    margin-top: 4px;
  }

  .parse-btn {
    height: 34px;
    padding: 0 14px;
    border: none;
    border-radius: 12px;
    background: rgba(75, 182, 255, 0.12);
    color: #1f8fff;
    cursor: pointer;
  }

  .add-btn {
    color: #1f8fff;
    background: rgba(75, 182, 255, 0.12);
    cursor: pointer;
  }

  .upload-btn {
    margin-top: 12px;
    width: 100%;
    height: 44px;
    border: none;
    border-radius: 12px;
    background: linear-gradient(135deg, #4bb6ff, #1f8fff);
    color: #fff;
    font-size: 14px;
    cursor: pointer;
  }

  .form {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .row {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 10px;
  }

  .label {
    font-size: 12px;
    color: #6fa9c9;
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

  :deep(.el-upload) {
    display: block;
    width: 100%;
  }

  .empty {
    width: 100%;
    padding: 40px 0;
    text-align: center;
    color: #999;
    font-size: 14px;
  }
</style>