<template>
  <div class="card">
    <div class="card-title">员工列表</div>

    <div class="list">
      <div v-for="item in users" :key="item.id" class="item">
        <div class="info">
          <div class="top">
            <div class="name">{{ item.name }}</div>

            <div class="dept">
              {{ item.department.name }}<span v-if="item.is_superuser"> · 超级用户</span><span v-if="item.is_hr"> ·
                HR</span>

              <span class="info-icon" @click="openDetail(item)">i</span>

              <div class="tooltip">
                <div class="line">姓名：{{ item.name }}</div>
                <div class="line">部门：{{ item.department.name }}</div>
                <div class="line">权限：<span v-if="item.is_superuser">超级用户
                    <span v-if="item.is_hr"> · </span>
                  </span>
                  <span v-if="item.is_hr">HR</span>
                  <span v-if="!(item.is_hr) && !(item.is_superuser)">无特殊权限</span>
                </div>
                <div class="line">邮箱：{{ item.email }}</div>
                <div class="line">
                  <span v-if="item.status == 'ACTIVE'">状态：已激活</span>
                  <span v-else-if="item.status == 'INACTIVE'">状态：未激活</span>
                  <span v-else>状态：已锁定</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <el-button class="update-btn" @click="onUpdateStatusClick(item)">
          修改状态
        </el-button>
      </div>
    </div>

    <el-button class="add-btn" @click="openAdd">新增员工</el-button>

    <el-dialog :close-on-click-modal="false" :close-on-press-escape="false" v-model="detailVisible" title="员工详情"
      width="520px" append-to-body style="border-radius: 12px;">
      <div v-if="currentItem" class="detail">
        <div class="row">
          <div class="label">姓名</div>
          <div class="value">{{ currentItem.name }}</div>
        </div>

        <div class="row">
          <div class="label">部门</div>
          <div class="value">{{ currentItem.department.name }}</div>
        </div>

        <div class="row">
          <div class="label">权限</div>
          <div class="value"><span v-if="currentItem.is_superuser">超级用户
              <span v-if="currentItem.is_hr"> · </span>
            </span>
            <span v-if="currentItem.is_hr">HR</span>
            <span v-if="!(currentItem.is_hr) && !(currentItem.is_superuser)">无特殊权限</span>
          </div>
        </div>

        <div class="row">
          <div class="label">邮箱</div>
          <div class="value">{{ currentItem.email }}</div>
        </div>

        <div class="row">
          <div class="label">状态</div>
          <div class="value"><span v-if="currentItem.status == 'ACTIVE'">已激活</span>
            <span v-else-if="currentItem.status == 'INACTIVE'">未激活</span>
            <span v-else>已锁定</span>
          </div>
        </div>
      </div>
    </el-dialog>

    <el-dialog :close-on-click-modal="false" :close-on-press-escape="false" v-model="addVisible" title="新增员工"
      width="520px" append-to-body style="border-radius: 12px;">
      <el-select v-model="form.department_id" placeholder="请选择所属部门">
        <el-option v-for="d in departments" :label="d.name" :value="d.id" />
      </el-select>
      <div class="form">

        <div class="row">
          <el-input placeholder="请输入员工邮箱" v-model="form.email" />
        </div>

      </div>

      <template #footer>
        <button class="cancel-btn" @click="addVisible = false">取消</button>
        <button class="confirm-btn" @click="onAddUserClick">创建</button>
      </template>
    </el-dialog>
    <el-dialog :close-on-click-modal="false" :close-on-press-escape="false" v-model="updateVisible"
      style="border-radius: 12px;" append-to-body title="修改员工状态">
      <el-radio-group v-model="userStatus">
        <el-radio value="ACTIVE">已激活</el-radio>
        <el-radio value="INACTIVE">未激活</el-radio>
        <el-radio value="LOCKED">已锁定</el-radio>
      </el-radio-group>
      <template #footer>
        <button class="cancel-btn" @click="updateVisible = false">取消</button>
        <button class="confirm-btn" @click="onSaveUpdateClick">保存</button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
  import { ref, reactive, onMounted } from "vue"
  import * as interfaces from "@/request/interfaces/staffInterfaces"
  import staffRequest from "@/request/staffRequest"
  import { ElDialog, ElMessage, ElOption, ElSelect } from "element-plus"

  const users = ref<interfaces.StaffMember[]>([])
  const detailVisible = ref(false)
  const updateVisible = ref(false)
  const addVisible = ref(false)
  const currentItem = ref<interfaces.StaffMember | null>(null)
  const userStatus = ref<string | null>(null)
  const departments = ref<interfaces.Department[]>([])

  const onSaveUpdateClick = async () => {
    await staffRequest.updateUserStatus({ staff_member_id: currentItem.value!.id, staff_member_status: userStatus.value! })
    users.value = (await staffRequest.list()).staff_members
    updateVisible.value = false
    ElMessage.success("状态更新成功！")
  }

  onMounted(async () => {
    users.value = (await staffRequest.list()).staff_members
    departments.value = (await staffRequest.departmentList()).departments
    console.log(users.value)
  })

  const form = reactive({
    email: "",
    department_id: "",
  })

  const onUpdateStatusClick = (item: interfaces.StaffMember) => {
    currentItem.value = item
    userStatus.value = currentItem.value.status
    updateVisible.value = true
  }

  const openDetail = (item: interfaces.StaffMember) => {
    currentItem.value = item
    detailVisible.value = true
  }

  const openAdd = async () => {
    addVisible.value = true
  }

  const onAddUserClick = async () => {
    await staffRequest.sendInvitation(form)
    addVisible.value = false
    ElMessage.success("已发送邀请邮件！")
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
    margin-bottom: 12px;
  }

  .list {
    flex: 1;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding-bottom: 100px;
    scroll-behavior: smooth;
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
    flex-shrink: 0;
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

  .update-btn {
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
    margin-top: 10px;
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