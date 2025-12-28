<template>
  <div class="table-demo">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>表格组件示例</span>
          <el-button type="primary" @click="handleAdd">新增</el-button>
        </div>
      </template>

      <el-table :data="tableData" v-loading="loading" stripe border style="width: 100%">
        <el-table-column prop="id" label="编号" width="80" />
        <el-table-column prop="name" label="姓名" width="120" />
        <el-table-column prop="gender" label="性别" width="80">
          <template #default="{ row }">
            <el-tag :type="row.gender === '男' ? 'primary' : 'success'" size="small">
              {{ row.gender }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="phone" label="手机号" width="140" />
        <el-table-column prop="email" label="邮箱" width="200" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-switch v-model="row.status" active-text="启用" inactive-text="禁用" />
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-wrapper">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';

const loading = ref(false);
const currentPage = ref(1);
const pageSize = ref(10);
const total = ref(100);

const tableData = ref([
  { id: 1, name: '张三', gender: '男', phone: '13800138001', email: 'zhangsan@example.com', status: true, createTime: '2024-01-15 10:30:00' },
  { id: 2, name: '李四', gender: '男', phone: '13800138002', email: 'lisi@example.com', status: true, createTime: '2024-01-15 11:30:00' },
  { id: 3, name: '王五', gender: '女', phone: '13800138003', email: 'wangwu@example.com', status: false, createTime: '2024-01-15 12:30:00' },
  { id: 4, name: '赵六', gender: '男', phone: '13800138004', email: 'zhaoliu@example.com', status: true, createTime: '2024-01-15 13:30:00' },
  { id: 5, name: '钱七', gender: '女', phone: '13800138005', email: 'qianqi@example.com', status: true, createTime: '2024-01-15 14:30:00' }
]);

function handleAdd() {
  ElMessage.info('点击了新增按钮');
}

function handleEdit(row: any) {
  ElMessage.info(`编辑: ${row.name}`);
}

function handleDelete(row: any) {
  ElMessageBox.confirm(`确定要删除 ${row.name} 吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('删除成功');
  }).catch(() => {});
}

function handleSizeChange(val: number) {
  pageSize.value = val;
  loadData();
}

function handleCurrentChange(val: number) {
  currentPage.value = val;
  loadData();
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
.table-demo {
  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .pagination-wrapper {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }
}
</style>
