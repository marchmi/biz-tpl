<template>
  <div class="role-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>角色管理</span>
          <el-button type="primary" @click="handleAdd">
            <el-icon><Plus /></el-icon>
            新增角色
          </el-button>
        </div>
      </template>

      <el-table :data="tableData" v-loading="loading" stripe border style="width: 100%">
        <el-table-column prop="id" label="编号" width="80" />
        <el-table-column prop="name" label="角色名称" width="150" />
        <el-table-column prop="code" label="角色编码" width="150" />
        <el-table-column prop="sort" label="排序" width="100" align="center" />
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
            <el-button type="warning" link size="small" @click="handlePermission(row)">权限</el-button>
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
  { id: 1, name: '超级管理员', code: 'admin', sort: 1, status: true, description: '拥有所有权限', createTime: '2024-01-15 10:30:00' },
  { id: 2, name: '普通管理员', code: 'manager', sort: 2, status: true, description: '拥有大部分权限', createTime: '2024-01-15 11:30:00' },
  { id: 3, name: '普通用户', code: 'user', sort: 3, status: true, description: '拥有基础权限', createTime: '2024-01-15 12:30:00' },
  { id: 4, name: '访客', code: 'guest', sort: 4, status: false, description: '只读权限', createTime: '2024-01-15 13:30:00' }
]);

function handleAdd() {
  ElMessage.info('点击了新增角色');
}

function handleEdit(row: any) {
  ElMessage.info(`编辑角色: ${row.name}`);
}

function handlePermission(row: any) {
  ElMessage.info(`设置角色权限: ${row.name}`);
}

function handleDelete(row: any) {
  ElMessageBox.confirm(`确定要删除角色 ${row.name} 吗？`, '提示', {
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
.role-management {
  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}
</style>
