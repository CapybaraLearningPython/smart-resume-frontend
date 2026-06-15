<template>
    <div class="card">
        <div class="card-title">候选人列表</div>

        <div class="list">
            <div v-for="item in candidates" :key="item.id" class="item">
                <div class="info">
                    <div class="top-line">
                        <div class="name">{{ item.name }}</div>
                        <div class="meta">
                            {{ item.position }} · {{ item.email }}
                        </div>
                    </div>

                    <div class="score">
                        <span class="label">综合得分</span>
                        <span class="value">{{ item.score }}</span>
                        <span class="info-icon" @click="openDialog(item)">i</span>

                        <div class="tooltip">
                            <div>工作经验匹配度：{{ item.detail.exp }}</div>
                            <div>技术技能匹配度：{{ item.detail.skill }}</div>
                            <div>软技能潜力：{{ item.detail.soft }}</div>
                            <div>教育背景：{{ item.detail.edu }}</div>
                            <div>项目经验匹配度：{{ item.detail.project }}</div>

                            <div class="split"></div>

                            <div class="hover">总结：{{ item.summary }}</div>
                            <div class="hover">优势：{{ item.advantage }}</div>
                            <div class="hover">劣势：{{ item.weakness }}</div>
                        </div>
                    </div>
                </div>

                <button class="ai-btn">AI评分</button>
            </div>
        </div>
    </div>
    <el-dialog v-model="dialogVisible" title="候选人评分详情" width="560px" append-to-body style="border-radius: 12px;">
        <div v-if="currentItem" class="dialog">

            <div class="header">
                <div class="name">{{ currentItem.name }}</div>
                <div class="meta">{{ currentItem.position }}</div>
                <div class="score">综合得分 {{ currentItem.score }}</div>
            </div>

            <div class="divider"></div>

            <div class="grid">
                <div class="item">
                    <div class="k">经验</div>
                    <div class="v">{{ currentItem.detail.exp }}</div>
                </div>
                <div class="item">
                    <div class="k">技术</div>
                    <div class="v">{{ currentItem.detail.skill }}</div>
                </div>
                <div class="item">
                    <div class="k">软技能</div>
                    <div class="v">{{ currentItem.detail.soft }}</div>
                </div>
                <div class="item">
                    <div class="k">教育</div>
                    <div class="v">{{ currentItem.detail.edu }}</div>
                </div>
                <div class="item">
                    <div class="k">项目</div>
                    <div class="v">{{ currentItem.detail.project }}</div>
                </div>
            </div>

            <div class="divider"></div>

            <div class="section">
                <div class="title">总结</div>
                <div class="text">{{ currentItem.summary }}</div>
            </div>

            <div class="section">
                <div class="title">优势</div>
                <div class="text">{{ currentItem.advantage }}</div>
            </div>

            <div class="section">
                <div class="title">劣势</div>
                <div class="text">{{ currentItem.weakness }}</div>
            </div>

        </div>
    </el-dialog>
</template>

<script setup>
    import { ref } from "vue"

    const currentItem = ref(null)

    const openDialog = (item) => {
        currentItem.value = item
        dialogVisible.value = true
    }

    const dialogVisible = ref(false)

    const candidates = ref([
        {
            id: 1,
            name: "张三",
            email: "zhangsan@gmail.com",
            position: "Java后端工程师",
            score: 86,
            detail: {
                exp: 88,
                skill: 90,
                soft: 80,
                edu: 85,
                project: 84
            },
            summary: "具备扎实后端基础，技术栈完整，学习能力强，项目经验丰富，业务复杂度经验不足，具备扎实后端基础，技术栈完整，学习能力强，项目经验丰富，业务复杂度经验不足,具备扎实后端基础，技术栈完整，学习能力强，项目经验丰富，业务复杂度经验不足，具备扎实后端基础，技术栈完整，学习能力强，项目经验丰富，业务复杂度经验不足",
            advantage: "具备扎实后端基础，技术栈完整，学习能力强，项目经验丰富，业务复杂度经验不足，具备扎实后端基础，技术栈完整，学习能力强，项目经验丰富，业务复杂度经验不足",
            weakness: "具备扎实后端基础，技术栈完整，学习能力强，项目经验丰富，业务复杂度经验不足，具备扎实后端基础，技术栈完整，学习能力强，项目经验丰富，业务复杂度经验不足"
        },
        {
            id: 2,
            name: "李四",
            email: "lisi@qq.com",
            position: "前端工程师",
            score: 79,
            detail: {
                exp: 75,
                skill: 82,
                soft: 78,
                edu: 80,
                project: 77
            },
            summary: "具备扎实后端基础，技术栈完整，学习能力强，项目经验丰富，业务复杂度经验不足",
            advantage: "具备扎实后端基础，技术栈完整，学习能力强，项目经验丰富，业务复杂度经验不足",
            weakness: "具备扎实后端基础，技术栈完整，学习能力强，项目经验丰富，业务复杂度经验不足"
        }
    ])
</script>

<style scoped>
    .card {
        width: 100%;
        background: rgba(255, 255, 255, 0.75);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(120, 190, 255, 0.25);
        border-radius: 16px;
        padding: 22px;
    }

    .card-title {
        font-size: 15px;
        font-weight: 500;
        color: #0b4f7a;
        margin-bottom: 16px;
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

    .item {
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

</style>