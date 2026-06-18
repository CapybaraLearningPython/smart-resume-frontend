<template>
  <div class="layout">
    <div class="bg"></div>

    <div class="topbar">
      <div class="logo">Smart CV</div>

      <div class="user">
        <div class="avatar">
          <img src="https://cdn-icons-png.flaticon.com/512/9187/9187532.png" />
        </div>
        <div class="name">{{ user.name }}</div>
        <el-button class="logout-btn" @click="onLogoutClick">登出</el-button>
      </div>
    </div>

    <div class="body">
      <div class="sidebar">
        <div class="menu">
          <div v-for="item in menus" :key="item.name" class="menu-item" :class="{ active: active === item.name }"
            @click="active = item.name, router.push({ name: item.name })">
            {{ item.label }}
          </div>
        </div>

        <div class="bottom">@Resume Intelligence System</div>
      </div>

      <div class="main">
        <div class="content">
          <RouterView></RouterView>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { reactive, ref } from "vue"
  import { useRouter } from "vue-router"
  import { useAuthStore } from "@/stores/authStore"


  const authStore = useAuthStore()
  const active = ref("job")
  const router = useRouter()

  const user = reactive({
    name: authStore.user?.name
  })

  const menus = [
    { name: "positions", label: "职位管理" },
    { name: "parse_resume", label: "简历解析" },
    { name: "candidates", label: "候选人管理" },
    { name: "staff", label: "员工后台" }
  ]

  const onLogoutClick = () => {
    authStore.clear()
    router.push({ name: "login" })
  }
</script>

<style scoped>
  .layout {
    height: 100vh;
    display: flex;
    flex-direction: column;
    position: relative;
    font-family: -apple-system, BlinkMacSystemFont, "PingFang SC";
  }

  .bg {
    position: absolute;
    inset: 0;
    background: linear-gradient(225deg, #bde7ff 0%, #eaf7ff 40%, #ffffff 100%);
    z-index: 0;
  }

  .topbar {
    height: 64px;
    width: 100%;
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 26px;
    background: rgba(255, 255, 255, 0.65);
    backdrop-filter: blur(18px);
    border-bottom: 1px solid rgba(120, 190, 255, 0.2);
    flex-shrink: 0
  }

  .logo {
    font-size: 30px;
    font-weight: 600;
    color: #1f8fff;
  }

  .user {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .avatar {
    width: 20px;
    height: 20px;
    border-radius: 50%;
  }

  .avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .name {
    font-size: 14px;
    color: #0b4f7a;
    font-weight: 500;
  }

  .body {
    flex: 1;
    display: flex;
    position: relative;
    z-index: 1;
    overflow: hidden;
    min-height: 0;
  }

  .sidebar {
    width: 240px;
    background: rgba(255, 255, 255, 0.75);
    backdrop-filter: blur(20px);
    border-right: 1px solid rgba(120, 190, 255, 0.25);
    display: flex;
    flex-direction: column;
    flex-shrink: 0
  }

  .menu {
    flex: 1;
    padding: 18px 10px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .menu-item {
    padding: 10px 14px;
    border-radius: 10px;
    font-size: 14px;
    color: #2f86b8;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .menu-item:hover {
    background: rgba(75, 182, 255, 0.08);
    color: #1f8fff;
  }

  .menu-item.active {
    background: linear-gradient(135deg, rgba(75, 182, 255, 0.18), rgba(31, 143, 255, 0.08));
    color: #0b4f7a;
    font-weight: 500;
  }

  .bottom {
    padding: 16px 22px;
    font-size: 12px;
    color: #7aa6bf;
    border-top: 1px solid rgba(120, 190, 255, 0.15);
  }

  .main {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .content {
    flex: 1;
    padding: 26px;
    color: #2f86b8;
    overflow-y: auto;
    height: 0;
  }

  .logout-btn {
    font-size: 14px;
    color: #1f8fff;
    font-weight: 500;
    background-color: #ffffff;
    cursor: pointer;
    border-radius: 12px;
  }
</style>