<template>
    <div class="card">
        <div class="card-title">职位列表</div>

        <div class="list">
            <div v-for="item in positions" :key="(item.id as string)" class="item">
                <div class="info">
                    <div class="top">
                        <div class="name">{{ item.title }}</div>

                        <div class="dept">
                            {{ item.department.name }}

                            <span class="info-icon" @click="openDialog(item)">i</span>

                            <div class="tooltip">
                                <div class="line">部门：{{ item.department.name }}</div>
                                <div class="line">薪资：{{ item.salary_min / 1000 }}k - {{ item.salary_max / 1000 }}k</div>
                                <div class="line">描述：{{ item.description }}</div>
                                <div class="line">要求：{{ item.requirements }}</div>
                                <div class="line">学历：{{ item.required_education }}及以上</div>
                                <div class="line">经验：{{ item.years_of_working }}年及以上工作经验</div>
                            </div>
                        </div>
                    </div>
                </div>

                <button class="delete-btn" @click="deletePosition(item.id!)">删除</button>
            </div>
        </div>

        <button class="add-btn" @click="onCreatePositionClick">新增职位</button>
        <el-dialog v-model="dialogVisible" title="职位详情" width="600px" append-to-body style="border-radius: 12px;">
            <div v-if="currentItem" class="dialog">
                <div class="dialog-row">
                    <div class="dialog-label">所属部门</div>
                    <div class="dialog-value">{{ currentItem.department.name }}</div>
                </div>

                <div class="dialog-row">
                    <div class="dialog-label">薪资范围</div>
                    <div class="dialog-value">
                        {{ currentItem.salary_min / 1000 }}k - {{ currentItem.salary_max / 1000 }}k
                    </div>
                </div>

                <div class="dialog-row">
                    <div class="dialog-label">学历要求</div>
                    <div class="dialog-value">
                        {{ currentItem.required_education }}及以上
                    </div>
                </div>

                <div class="dialog-row">
                    <div class="dialog-label">工作经验</div>
                    <div class="dialog-value">
                        {{ currentItem.years_of_working }}年及以上
                    </div>
                </div>

                <div class="dialog-block">
                    <div class="dialog-label">职位描述</div>
                    <div class="dialog-content">
                        {{ currentItem.description }}
                    </div>
                </div>

                <div class="dialog-block">
                    <div class="dialog-label">岗位要求</div>
                    <div class="dialog-content">
                        {{ currentItem.requirements }}
                    </div>
                </div>
            </div>
        </el-dialog>
        <el-dialog v-model="addVisible" title="新增职位" width="700px" append-to-body :close-on-click-modal="false"
            style="border-radius: 12px;">
            <div class="position-form">
                <div class="position-row">
                    <div class="position-label">所属部门</div>
                    <el-select v-model="form.department_id" placeholder="请选择部门">
                        <el-option v-for="d in departments" :key="d.id" :label="d.name" :value="d.id" />
                    </el-select>
                </div>

                <div class="position-row">
                    <div class="position-label">职位名称</div>
                    <el-input v-model="form.title" />
                </div>

                <div class="position-row">
                    <div class="position-label">最低薪资</div>
                    <el-input-number v-model="form.salary_min" :min="0" :step="1000" style="width: 100%;" />
                </div>

                <div class="position-row">
                    <div class="position-label">最高薪资</div>
                    <el-input-number v-model="form.salary_max" :min="0" :step="1000" style="width: 100%;" />
                </div>

                <div class="position-row">
                    <div class="position-label">学历要求</div>
                    <el-select v-model="form.required_education" placeholder="请选择学历要求">
                        <el-option label="大专" value="大专" />
                        <el-option label="学士" value="学士" />
                        <el-option label="硕士" value="硕士" />
                        <el-option label="博士" value="博士" />
                    </el-select>
                </div>

                <div class="position-row">
                    <div class="position-label">工作经验</div>
                    <el-input-number v-model="form.years_of_working" :min="0" :max="30" style="width: 100%;" />
                </div>

                <div class="position-row">
                    <div class="position-label">职位描述</div>
                    <el-input v-model="form.description" type="textarea" :rows="6" />
                </div>

                <div class="position-row">
                    <div class="position-label">岗位要求</div>
                    <el-input v-model="form.requirements" type="textarea" :rows="6" />
                </div>
            </div>

            <template #footer>
                <el-button class="cancel-btn" @click="addVisible = false">取消</el-button>
                <el-button class="confirm-btn" @click="onSavePositionClick">创建职位</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
    import { ref, onMounted, reactive } from "vue"
    import positionRequest from "@/request/positionRequest"
    import type { Position } from "@/request/interfaces/positionInterfaces"
    import type { Department } from "@/request/interfaces/staffInterfaces"
    import staffRequest from "@/request/staffRequest"
    import { ElMessage } from "element-plus"

    const dialogVisible = ref(false)
    const departments = ref<Department[]>([])
    const addVisible = ref(false)
    const currentItem = ref<Position | null>(null)
    const positions = ref<Position[]>([])
    const form = reactive<Partial<Position>>({
        department_id: "",
        title: "",
        description: "",
        requirements: "",
        salary_min: 0,
        salary_max: 0,
        required_education: "",
        years_of_working: 0,
    })

    const deletePosition = async (id: string) => {
        await positionRequest.deletePosition(id)
        positions.value = (await positionRequest.getPositionList()).positions
        ElMessage.success("删除成功")
    }
    const onCreatePositionClick = () => {
        addVisible.value = true
    }

    const onSavePositionClick = async () => {
        await positionRequest.createPosition({ "position": form })
        positions.value = (await positionRequest.getPositionList()).positions
        ElMessage.success("职位创建成功！")
        addVisible.value = false
    }

    onMounted(async () => {
        const response = await positionRequest.getPositionList()
        positions.value = response.positions
        const dep_res = await staffRequest.departmentList()
        departments.value = dep_res.departments
    })

    const openDialog = (item: Position) => {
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

    .dialog {
        display: flex;
        flex-direction: column;
        gap: 14px;
    }

    .dialog-row {
        display: flex;
        align-items: flex-start;
        gap: 12px;
    }

    .dialog-label {
        width: 72px;
        flex-shrink: 0;
        font-size: 13px;
        color: #6fa9c9;
    }

    .dialog-value {
        flex: 1;
        font-size: 13px;
        color: #0b4f7a;
        line-height: 1.7;
    }

    .dialog-block {
        display: flex;
        flex-direction: column;
        gap: 6px;
    }

    .dialog-content {
        padding: 12px;
        border-radius: 12px;
        background: rgba(75, 182, 255, 0.08);
        border: 1px solid rgba(120, 190, 255, 0.15);
        font-size: 13px;
        color: #0b4f7a;
        line-height: 1.8;
        white-space: pre-wrap;
        word-break: break-word;
    }

    .position-form {
        display: flex;
        flex-direction: column;
        gap: 14px;
    }

    .position-row {
        display: flex;
        flex-direction: column;
        gap: 6px;
    }

    .position-label {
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
</style>