<template>
    <div class="page">
        <div class="bg"></div>

        <div class="card">
            <div class="header">
                <div class="title">员工注册</div>
                <div class="sub">Smart CV@Resume Intelligence System</div>
            </div>

            <div class="form">
                <div class="row">
                    <div class="label">邮箱</div>
                    <el-input v-model="form.email" placeholder="请输入邮箱" />
                </div>

                <div class="row">
                    <div class="label">邀请码</div>
                    <el-input v-model="form.invitation_code" placeholder="请输入邀请码" />
                </div>

                <div class="row">
                    <div class="label">姓名</div>
                    <el-input v-model="form.name" placeholder="请输入姓名" />
                </div>

                <div class="row">
                    <div class="label">密码</div>
                    <el-input v-model="form.password" type="password" show-password placeholder="请输入密码" />
                </div>

                <el-button class="btn" @click="onRegistrationClick">注册</el-button>

                <div class="hint">注册即表示同意系统使用协议</div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
    import { reactive } from "vue"
    import staffRequest from "@/request/staffRequest";
    import { ElMessage } from "element-plus";
    import { useRouter } from "vue-router";

    const router = useRouter()
    const form = reactive({
        email: "",
        invitation_code: "",
        name: "",
        password: ""
    })

    const onRegistrationClick = async () => {
        const response = await staffRequest.register(form)
        const dingTalkAuthUrl = await staffRequest.dingtalkAuth(response.id)
        ElMessage.success("注册成功，绑定钉钉账号后即可登录！即将跳转...")
        await new Promise(resolve => setTimeout(resolve, 2000))
        window.location.href = dingTalkAuthUrl.auth_url
    }


</script>

<style scoped>
    .page {
        width: 100vw;
        height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        overflow: hidden;
        position: relative;
        background: #f5f9ff;
    }

    .bg {
        position: absolute;
        inset: 0;
        background:
            radial-gradient(circle at 15% 20%, rgba(75, 182, 255, 0.28), transparent 40%),
            radial-gradient(circle at 85% 30%, rgba(31, 143, 255, 0.18), transparent 45%),
            radial-gradient(circle at 50% 85%, rgba(120, 200, 255, 0.16), transparent 50%);
        filter: blur(24px);
    }

    .card {
        width: 460px;
        padding: 34px;
        border-radius: 14px;
        background: rgba(255, 255, 255, 0.78);
        backdrop-filter: blur(22px);
        border: 1px solid rgba(120, 190, 255, 0.25);
        box-shadow: 0 40px 80px rgba(0, 120, 200, 0.10);
        z-index: 1;
    }

    .header {
        margin-bottom: 18px;
    }

    .title {
        font-size: 20px;
        font-weight: 600;
        color: #0b4f7a;
    }

    .sub {
        font-size: 12px;
        color: #6fa9c9;
        margin-top: 6px;
    }

    .form {
        display: flex;
        flex-direction: column;
        gap: 14px;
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

    .btn {
        margin-top: 10px;
        height: 42px;
        border-radius: 12px;
        background: linear-gradient(135deg, #4bb6ff, #1f8fff);
        color: #fff;
        border: none;
    }

    .hint {
        margin-top: 10px;
        font-size: 12px;
        color: #9bbbd3;
        text-align: center;
    }
</style>