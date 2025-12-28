<template>
  <div class="menu-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>菜单管理</span>
          <el-button type="primary" @click="handleAdd">
            <el-icon><Plus /></el-icon>
            新增菜单
          </el-button>
        </div>
      </template>

      <el-table :data="tableData" v-loading="loading" stripe border style="width: 100%" row-key="id">
        <el-table-column prop="id" label="编号" width="80" />
        <el-table-column prop="name" label="菜单名称" width="150" />
        <el-table-column prop="icon" label="图标" width="100" align="center">
          <template #default="{ row }">
            <el-icon v-if="row.icon"><component :is="row.icon" /></el-icon>
          </template>
        </el-table-column>
        <el-table-column prop="type" label="类型" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.type === 'directory' ? 'warning' : 'primary'" size="small">
              {{ row.type === 'directory' ? '目录' : '菜单' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="path" label="路由地址" width="200" />
        <el-table-column prop="component" label="组件路径" width="200" />
        <el-table-column prop="sort" label="排序" width="100" align="center" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status ? 'success' : 'danger'" size="small">
              {{ row.status ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button type="success" link size="small" @click="handleAddChild(row)" v-if="row.type === 'directory'">新增子菜单</el-button>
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
  { id: 1, name: '系统管理', icon: 'Setting', type: 'directory', path: '/system', component: 'Layout', sort: 1, status: true },
  { id: 2, name: '用户管理', icon: 'User', type: 'menu', path: '/system/user', component: 'system/user/index', sort: 1, status: true },
  { id: 3, name: '角色管理', icon: 'UserFilled', type: 'menu', path: '/system/role', component: 'system/role/index', sort: 2, status: true },
  { id: 4, name: '菜单管理', icon: 'List', type: 'menu', path: '/system/menu', component: 'system/menu/index', sort: 3, status: true },
  { id: 5, name: '系统监控', icon: 'Monitor', type: 'directory', path: '/monitor', component: 'Layout', sort: 2, status: true },
  { id: 6, name: '操作日志', icon: 'Clock', type: 'menu', path: '/monitor/logs', component: 'monitor/logs/index', sort: 1, status: true }
]);

function handleAdd() {
  ElMessage.info('点击了新增菜单');
}

function handleEdit(row: any) {
  ElMessage.info(`编辑菜单: ${row.name}`);
}

function handleAddChild(row: any) {
  ElMessage.info(`新增子菜单: ${row.name}`);
}

function handleDelete(row: any) {
  ElMessageBox.confirm(`确定要删除菜单 ${row.name} 吗？`, '提示', {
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
.menu-management {
  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}
</style>
