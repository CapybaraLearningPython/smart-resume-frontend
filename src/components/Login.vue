<template>
  <div class="page">
    <div class="bg"></div>

    <div class="card">
      <div class="left">
        <div class="brand">Smart CV</div>

        <div class="title">智能简历筛选平台</div>

        <div class="desc">
          面向企业的人才数据中台，支持结构化简历解析、智能筛选与候选人管理。
        </div>

        <div class="points">
          <div>· AI 简历解析与评分</div>
          <div>· 候选人数据统一管理</div>
          <div>· 招聘流程自动化流转</div>
        </div>

        <div class="footer-note">@Resume Intelligence System</div>
      </div>

      <div class="right">
        <div class="login-title">账户登录</div>
        <div class="login-sub">进入招聘管理后台</div>

        <div class="form">
          <div class="field">
            <el-input v-model="form.email" placeholder="邮箱" />
          </div>

          <div class="field">
            <el-input v-model="form.password" type="password" show-password placeholder="密码" />
          </div>

          <button class="btn" @click="onLoginClick">登录系统</button>
        </div>

        <div class="hint">建议使用企业认证账号登录</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { reactive } from "vue"
  import staffRequest from "@/request/staffRequest";
  import { useAuthStore } from "@/stores/authStore";
  import { useRouter } from "vue-router";

  const authStore = useAuthStore()
  const router = useRouter()

  const form = reactive({
    email: "",
    password: ""
  })

  const onLoginClick = async () => {
    const response = await staffRequest.login(form)
    const accessToken = response.access_token
    const refreshToken = response.refresh_token
    const staff_member = response.staff_member
    authStore.setAccessToken(accessToken)
    authStore.setRefreshToken(refreshToken)
    authStore.setUser(staff_member)
    console.log(authStore.accessToken)
    await router.push({ name: "positions" })
  }
</script>

<style scoped>
  .page {
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", Arial;
    overflow: hidden;
  }

  .bg {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 15% 20%, #bde7ff 0%, transparent 40%),
      radial-gradient(circle at 85% 30%, #7fcfff 0%, transparent 45%),
      linear-gradient(135deg, #eaf7ff, #ffffff);
  }

  .card {
    width: 920px;
    height: 460px;
    display: flex;
    border-radius: 22px;
    overflow: hidden;
    background: rgba(255, 255, 255, 0.78);
    backdrop-filter: blur(22px);
    border: 1px solid rgba(120, 190, 255, 0.25);
    box-shadow: 0 30px 80px rgba(0, 120, 200, 0.15);
  }

  .left {
    flex: 1.2;
    padding: 44px 56px;
    background: linear-gradient(135deg, rgba(75, 182, 255, 0.15), rgba(31, 143, 255, 0.05));
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .brand {
    font-size: 18px;
    color: #1f8fff;
    font-weight: 600;
  }

  .title {
    font-size: 32px;
    font-weight: 600;
    color: #0b4f7a;
    margin-top: 10px;
  }

  .desc {
    margin-top: 14px;
    font-size: 14px;
    line-height: 1.6;
    color: #3a6f8f;
    max-width: 360px;
  }

  .points {
    margin-top: 22px;
    font-size: 14px;
    color: #2f86b8;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .footer-note {
    margin-top: 26px;
    font-size: 12px;
    color: #7aa6bf;
  }

  .right {
    flex: 1;
    padding: 44px 50px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .login-title {
    font-size: 22px;
    font-weight: 600;
    color: #0b4f7a;
  }

  .login-sub {
    font-size: 13px;
    color: #6fa9c9;
    margin-top: 6px;
    margin-bottom: 22px;
  }

  .form {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .field :deep(.el-input__wrapper) {
    border-radius: 10px;
    padding: 6px 14px;
    box-shadow: 0 0 0 1px rgba(120, 190, 255, 0.25) inset;
    background: rgba(255, 255, 255, 0.9);
  }

  .field :deep(.el-input__wrapper.is-focus) {
    box-shadow: 0 0 0 1px #4bb6ff inset, 0 0 0 3px rgba(75, 182, 255, 0.15);
  }

  .btn {
    margin-top: 4px;
    height: 42px;
    border: none;
    border-radius: 10px;
    background: linear-gradient(135deg, #4bb6ff, #1f8fff);
    color: #fff;
    font-size: 14px;
    cursor: pointer;
  }

  .btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 12px 24px rgba(31, 143, 255, 0.25);
  }

  .hint {
    margin-top: 14px;
    font-size: 12px;
    color: #7aa6bf;
  }
</style>