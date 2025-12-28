<template>
  <div class="dialog-demo">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>弹窗组件示例</span>
        </div>
      </template>

      <div class="button-group">
        <el-button type="primary" @click="visible1 = true">基础弹窗</el-button>
        <el-button type="primary" @click="visible2 = true">表单弹窗</el-button>
        <el-button type="primary" @click="visible3 = true">确认提示</el-button>
        <el-button type="primary" @click="visible4 = true">消息提示</el-button>
      </div>
    </el-card>

    <el-dialog v-model="visible1" title="基础弹窗" width="500px">
      <p>这是一个基础弹窗示例，包含标题、内容和底部按钮。</p>
      <template #footer>
        <el-button @click="visible1 = false">取消</el-button>
        <el-button type="primary" @click="visible1 = false">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="visible2" title="表单弹窗" width="500px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="用户名">
          <el-input v-model="form.username" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.password" type="password" show-password />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="visible2 = false">取消</el-button>
        <el-button type="primary" @click="visible2 = false">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="visible3" title="确认提示" width="400px" center>
      <el-icon style="color: #e6a23c; font-size: 24px; margin-right: 8px"><Warning /></el-icon>
      <span>确定要执行此操作吗？此操作不可撤销。</span>
      <template #footer>
        <el-button @click="visible3 = false">取消</el-button>
        <el-button type="primary" @click="visible3 = false; ElMessage.success('操作成功')">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { ElMessage } from 'element-plus';

const visible1 = ref(false);
const visible2 = ref(false);
const visible3 = ref(false);
const visible4 = ref(false);

const form = reactive({
  username: '',
  password: ''
});
</script>

<style lang="scss" scoped>
.dialog-demo {
  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .button-group {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
  }
}
</style>
