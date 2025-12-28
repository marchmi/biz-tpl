<template>
  <div class="dict-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>字典管理</span>
          <el-button type="primary" @click="handleAdd">
            <el-icon><Plus /></el-icon>
            新增字典
          </el-button>
        </div>
      </template>

      <el-table :data="tableData" v-loading="loading" stripe border style="width: 100%">
        <el-table-column prop="id" label="编号" width="80" />
        <el-table-column prop="name" label="字典名称" width="200" />
        <el-table-column prop="type" label="字典类型" width="200" />
        <el-table-column prop="code" label="字典编码" width="200" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status ? 'success' : 'danger'" size="small">
              {{ row.status ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="description" label="描述" />
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button type="success" link size="small" @click="handleData(row)">字典数据</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';

const loading = ref(false);

const tableData = ref([
  { id: 1, name: '用户性别', type: 'sex', code: 'sys_user_sex', status: true, description: '用户性别字典', createTime: '2024-01-15 10:30:00' },
  { id: 2, name: '系统状态', type: 'status', code: 'sys_status', status: true, description: '系统状态字典', createTime: '2024-01-15 11:30:00' },
  { id: 3, name: '菜单类型', type: 'type', code: 'sys_menu_type', status: true, description: '菜单类型字典', createTime: '2024-01-15 12:30:00' },
  { id: 4, name: '操作类型', type: 'operate', code: 'sys_operate_type', status: true, description: '操作类型字典', createTime: '2024-01-15 13:30:00' }
]);

function handleAdd() {
  ElMessage.info('点击了新增字典');
}

function handleEdit(row: any) {
  ElMessage.info(`编辑字典: ${row.name}`);
}

function handleData(row: any) {
  ElMessage.info(`查看字典数据: ${row.name}`);
}

function handleDelete(row: any) {
  ElMessageBox.confirm(`确定要删除字典 ${row.name} 吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('删除成功');
  }).catch(() => {});
}

function loadData() {
  loading.value = true;
  setTimeout(() => {
    loading.value = false;
  }, 500);
}

onMounted(() => {
  loadData();
});
</script>

<style lang="scss" scoped>
.dict-management {
  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}
</style>
