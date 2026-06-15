<template>
  <div class="card">
    <div class="card-title">简历列表</div>

    <div class="list">
      <div v-for="item in resumes" :key="item.id" class="item">
        <div class="info">
          <div class="name">{{ item.name }}</div>
          <div class="meta">
            {{ item.email }} · {{ item.position }} · {{ item.time }}
          </div>
        </div>

        <button class="parse-btn" @click="openDialog(item)">解析</button>
      </div>
    </div>

    <button class="upload-btn">上传简历</button>

    <el-dialog
      v-model="dialogVisible"
      title="简历解析结果"
      width="600px"
      append-to-body
      style="border-radius: 12px;"
    >
      <div class="form">
        <div class="row">
          <div class="label">姓名</div>
          <input v-model="form.name" />
        </div>

        <div class="row">
          <div class="label">邮箱</div>
          <input v-model="form.email" />
        </div>

        <div class="row">
          <div class="label">岗位</div>
          <input v-model="form.position" />
        </div>

        <div class="row">
          <div class="label">学历</div>
          <input v-model="form.education" />
        </div>

        <div class="row">
          <div class="label">技能</div>
          <input v-model="form.skills" />
        </div>
      </div>

      <template #footer>
        <button class="cancel-btn" @click="dialogVisible = false">取消</button>
        <button class="confirm-btn" @click="dialogVisible = false">创建候选人</button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue"

const dialogVisible = ref(false)

const resumes = ref([
  { id: 1, name: "张三", email: "zhangsan@gmail.com", position: "Java后端工程师", time: "2026-06-15" },
  { id: 2, name: "李四", email: "lisi@qq.com", position: "前端工程师", time: "2026-06-14" },
  { id: 3, name: "王五", email: "wangwu@outlook.com", position: "产品经理", time: "2026-06-13" }
])

const form = reactive({
  name: "",
  email: "",
  position: "",
  education: "",
  skills: ""
})

function openDialog(item) {
  form.name = item.name
  form.email = item.email
  form.position = item.position
  form.education = "本科"
  form.skills = "Java / Vue / Spring"
  dialogVisible.value = true
}
</script>

<style scoped>
.card {
  width: 100%;
  background: rgba(255,255,255,0.75);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(120,190,255,0.25);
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

.item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px;
  border-radius: 12px;
  background: rgba(255,255,255,0.6);
  border: 1px solid rgba(120,190,255,0.15);
}

.name {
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
  background: rgba(75,182,255,0.12);
  color: #1f8fff;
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
}

.label {
  font-size: 12px;
  color: #6fa9c9;
}

input {
  height: 36px;
  border-radius: 12px;
  border: 1px solid rgba(120,190,255,0.25);
  padding: 0 10px;
  outline: none;
}

.cancel-btn {
  height: 36px;
  padding: 0 14px;
  border: none;
  border-radius: 12px;
  background: rgba(120,120,120,0.1);
  color: #666;
  margin-right: 8px;
}

.confirm-btn {
  height: 36px;
  padding: 0 14px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #4bb6ff, #1f8fff);
  color: #fff;
}
</style>