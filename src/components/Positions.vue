<template>
    <div class="card">
        <div class="card-title">职位列表</div>

        <div class="list">
            <div v-for="item in jobs" :key="item.id" class="item">
                <div class="info">
                    <div class="top">
                        <div class="name">{{ item.title }}</div>

                        <div class="dept">
                            {{ item.department }}

                            <span class="info-icon" @click="openDialog(item)">i</span>

                            <div class="tooltip">
                                <div class="line">部门：{{ item.department }}</div>
                                <div class="line">地点：{{ item.location }}</div>
                                <div class="line">时间：{{ item.time }}</div>
                                <div class="line">类型：{{ item.type }}</div>
                            </div>
                        </div>
                    </div>
                </div>

                <button class="delete-btn" @click="removeJob(item.id)">删除</button>
            </div>
        </div>

        <button class="add-btn" @click="dialogVisible = true">新增职位</button>

        <el-dialog v-model="dialogVisible" title="职位详情" width="520px" append-to-body style="border-radius: 12px;">
            <div v-if="currentItem" class="dialog">
                <div class="row">职位：{{ currentItem.title }}</div>
                <div class="row">部门：{{ currentItem.department }}</div>
                <div class="row">地点：{{ currentItem.location }}</div>
                <div class="row">时间：{{ currentItem.time }}</div>
                <div class="row">类型：{{ currentItem.type }}</div>
            </div>
        </el-dialog>
    </div>
</template>

<script setup>
    import { ref } from "vue"

    const dialogVisible = ref(false)
    const currentItem = ref(null)

    const jobs = ref([
        { id: 1, title: "Java后端工程师", department: "研发部", location: "深圳", time: "2026-06-15", type: "全职" },
        { id: 2, title: "前端工程师", department: "研发部", location: "上海", time: "2026-06-14", type: "全职" },
        { id: 3, title: "产品经理", department: "产品部", location: "北京", time: "2026-06-13", type: "全职" }
    ])

    function removeJob(id) {
        jobs.value = jobs.value.filter(i => i.id !== id)
    }

    function openDialog(item) {
        currentItem.value = item
        dialogVisible.value = true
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
        display: inline-flex;
        align-items: center;
        gap: 6px;
        position: relative;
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

    .dept:hover .tooltip {
        display: block;
    }

    .line {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .delete-btn {
        height: 34px;
        padding: 0 14px;
        border: none;
        border-radius: 12px;
        background: rgba(255, 90, 90, 0.1);
        color: #ff4d4f;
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

    .dialog {
        font-size: 13px;
        color: #0b4f7a;
        display: flex;
        flex-direction: column;
        gap: 8px;
    }

    .row {
        display: flex;
        justify-content: space-between;
    }
</style>