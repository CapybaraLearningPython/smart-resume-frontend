<template>
  <div class="card">
    <div class="card-title">员工列表</div>

    <div class="list">
      <div v-for="item in users" :key="item.id" class="item">
        <div class="info">
          <div class="top">
            <div class="name">{{ item.name }}</div>

            <div class="dept">
              {{ item.department }} · {{ item.role }}

              <span class="info-icon" @click="openDetail(item)">i</span>

              <div class="tooltip">
                <div class="line">姓名：{{ item.name }}</div>
                <div class="line">部门：{{ item.department }}</div>
                <div class="line">权限：{{ item.role }}</div>
                <div class="line">邮箱：{{ item.email }}</div>
                <div class="line">状态：{{ item.status }}</div>
              </div>
            </div>
          </div>
        </div>

        <button class="status-btn" @click="toggleStatus(item)">
          {{ item.status === "启用" ? "禁用" : "启用" }}
        </button>
      </div>
    </div>

    <button class="add-btn" @click="openAdd">新增员工</button>

    <el-dialog
      v-model="detailVisible"
      title="员工详情"
      width="520px"
      append-to-body
      style="border-radius: 12px;"
    >
      <div v-if="currentItem" class="detail">
        <div class="row">
          <div class="label">姓名</div>
          <div class="value">{{ currentItem.name }}</div>
        </div>

        <div class="row">
          <div class="label">部门</div>
          <div class="value">{{ currentItem.department }}</div>
        </div>

        <div class="row">
          <div class="label">权限</div>
          <div class="value">{{ currentItem.role }}</div>
        </div>

        <div class="row">
          <div class="label">邮箱</div>
          <div class="value">{{ currentItem.email }}</div>
        </div>

        <div class="row">
          <div class="label">状态</div>
          <div class="value">{{ currentItem.status }}</div>
        </div>
      </div>
    </el-dialog>

    <el-dialog
      v-model="addVisible"
      title="新增员工"
      width="520px"
      append-to-body
      style="border-radius: 12px;"
    >
      <div class="form">
        <div class="row">
          <div class="label">姓名</div>
          <input v-model="form.name" />
        </div>

        <div class="row">
          <div class="label">部门</div>
          <input v-model="form.department" />
        </div>

        <div class="row">
          <div class="label">邮箱</div>
          <input v-model="form.email" />
        </div>

        <div class="row">
          <div class="label">权限</div>
          <input v-model="form.role" />
        </div>
      </div>

      <template #footer>
        <button class="cancel-btn" @click="addVisible = false">取消</button>
        <button class="confirm-btn" @click="addUser">创建</button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue"

const users = ref([
  { id: 1, name: "张三", department: "研发部", role: "超级用户", email: "a@xx.com", status: "启用" },
  { id: 2, name: "李四", department: "产品部", role: "普通用户", email: "b@xx.com", status: "启用" },
  { id: 3, name: "王五", department: "HR", role: "普通用户", email: "c@xx.com", status: "禁用" }
])

const detailVisible = ref(false)
const addVisible = ref(false)
const currentItem = ref(null)

const form = reactive({
  name: "",
  department: "",
  email: "",
  role: "普通用户"
})

function toggleStatus(item) {
  item.status = item.status === "启用" ? "禁用" : "启用"
}

function openDetail(item) {
  currentItem.value = item
  detailVisible.value = true
}

function openAdd() {
  addVisible.value = true
}

function addUser() {
  users.value.push({
    id: Date.now(),
    ...form,
    status: "启用"
  })

  form.name = ""
  form.department = ""
  form.email = ""
  form.role = "普通用户"

  addVisible.value = false
}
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

.item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.6);
  border: 1px solid rgba(120, 190, 255, 0.15);
}

.top {
  display: flex;
  align-items: center;
  gap: 10px;
}

.name {
  font-size: 14px;
  font-weight: 500;
  color: #0b4f7a;
}

.dept {
  font-size: 12px;
  color: #6fa9c9;
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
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
}

.dept:hover .tooltip {
  display: block;
}

.tooltip {
  display: none;
  position: absolute;
  top: 22px;
  left: 0;
  width: 220px;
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

.line {
  white-space: nowrap;
}

.status-btn {
  height: 34px;
  padding: 0 14px;
  border: none;
  border-radius: 12px;
  background: rgba(75, 182, 255, 0.12);
  color: #1f8fff;
  cursor: pointer;
}

.add-btn {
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

.form .row {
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
  border: 1px solid rgba(120, 190, 255, 0.25);
  padding: 0 10px;
  outline: none;
}

.cancel-btn {
  height: 36px;
  padding: 0 14px;
  border: none;
  border-radius: 12px;
  background: rgba(120, 120, 120, 0.1);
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

.detail {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.detail .row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.detail .label {
  font-size: 12px;
  color: #6fa9c9;
}

.detail .value {
  font-size: 13px;
  color: #0b4f7a;
}
</style>