<template>
  <div class="error-page">
    <div class="error-content">
      <el-icon :size="120" color="#909399"><CircleCloseFilled /></el-icon>
      <h1 class="error-code">401</h1>
      <p class="error-message">抱歉，您没有权限访问此页面</p>
      <el-button type="primary" @click="goHome">返回首页</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

function goHome() {
  router.push('/');
}
</script>

<style lang="scss" scoped>
.error-page {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100vh;
  background: #f5f7fa;
}

.error-content {
  text-align: center;

  .error-code {
    margin: 20px 0;
    font-size: 72px;
    font-weight: 700;
    color: #404040;
  }

  .error-message {
    margin-bottom: 30px;
    font-size: 18px;
    color: #909399;
  }
}
</style>
