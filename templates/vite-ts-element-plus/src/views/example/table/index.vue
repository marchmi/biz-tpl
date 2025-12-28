<template>
  <div class="example-table">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>综合表格示例</span>
          <div class="header-actions">
            <el-input v-model="searchKeyword" placeholder="搜索..." prefix-icon="Search" style="width: 200px" clearable />
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button @click="handleExport">导出</el-button>
          </div>
        </div>
      </template>

      <el-table
        :data="tableData"
        v-loading="loading"
        stripe
        border
        style="width: 100%"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="50" />
        <el-table-column prop="id" label="编号" width="80" sortable />
        <el-table-column prop="name" label="名称" width="150" />
        <el-table-column prop="type" label="类型" width="120">
          <template #default="{ row }">
            <el-tag :type="getTypeTag(row.type)" size="small">{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-switch v-model="row.status" />
          </template>
        </el-table-column>
        <el-table-column prop="amount" label="金额" width="120" sortable>
          <template #default="{ row }">
            <span :class="{ 'text-success': row.amount > 0, 'text-danger': row.amount < 0 }">
              {{ row.amount > 0 ? '+' : '' }}{{ row.amount.toFixed(2) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" sortable />
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
            <el-button type="success" link size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="table-footer">
        <div class="selection-info">
          已选择 <span class="highlight">{{ selectedRows.length }}</span> 项
          <el-button type="text" @click="clearSelection">清空</el-button>
        </div>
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
import { ref, reactive, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';

const loading = ref(false);
const currentPage = ref(1);
const pageSize = ref(10);
const total = ref(100);
const searchKeyword = ref('');
const selectedRows = ref<any[]>([]);

const tableData = ref([
  { id: 1, name: '商品A', type: '电子产品', status: true, amount: 5999.00, createTime: '2024-01-15 10:30:00' },
  { id: 2, name: '商品B', type: '服装', status: true, amount: 299.50, createTime: '2024-01-15 11:30:00' },
  { id: 3, name: '商品C', type: '食品', status: false, amount: -150.00, createTime: '2024-01-15 12:30:00' },
  { id: 4, name: '商品D', type: '电子产品', status: true, amount: 2999.00, createTime: '2024-01-15 13:30:00' },
  { id: 5, name: '商品E', type: '家居', status: true, amount: 599.99, createTime: '2024-01-15 14:30:00' }
]);

function getTypeTag(type: string) {
  const map: Record<string, string> = {
    '电子产品': '',
    '服装': 'success',
    '食品': 'warning',
    '家居': 'info'
  };
  return map[type] || '';
}

function handleSelectionChange(selection: any[]) {
  selectedRows.value = selection;
}

function clearSelection() {
  selectedRows.value = [];
}

function handleSearch() {
  ElMessage.info('搜索: ' + searchKeyword.value);
}

function handleExport() {
  ElMessage.info('导出数据');
}

function handleView(row: any) {
  ElMessage.info('查看: ' + row.name);
}

function handleEdit(row: any) {
  ElMessage.info('编辑: ' + row.name);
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
.example-table {
  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;

    .header-actions {
      display: flex;
      gap: 12px;
    }
  }

  .table-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 20px;

    .selection-info {
      .highlight {
        color: #409eff;
        font-weight: 600;
      }
    }
  }

  .text-success {
    color: #67c23a;
  }

  .text-danger {
    color: #f56c6c;
  }
}
</style>
