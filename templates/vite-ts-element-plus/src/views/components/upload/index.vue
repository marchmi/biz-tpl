<template>
  <div class="upload-demo">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>上传组件示例</span>
        </div>
      </template>

      <el-row :gutter="20">
        <el-col :xs="24" :md="12">
          <div class="upload-section">
            <h4>基础上传</h4>
            <el-upload
              action="#"
              :auto-upload="false"
              :on-change="handleChange"
              :on-remove="handleRemove"
              multiple
              limit="5"
            >
              <el-button type="primary">点击上传</el-button>
              <template #tip>
                <div class="el-upload__tip">支持jpg/png文件，单个不超过5MB</div>
              </template>
            </el-upload>
          </div>
        </el-col>

        <el-col :xs="24" :md="12">
          <div class="upload-section">
            <h4>拖拽上传</h4>
            <el-upload
              drag
              action="#"
              :auto-upload="false"
              :on-change="handleDragChange"
              multiple
            >
              <el-icon class="el-icon--upload"><upload-filled /></el-icon>
              <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
            </el-upload>
          </div>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus';
import { UploadFilled } from '@element-plus/icons-vue';

function handleChange(file: any) {
  ElMessage.success(`文件 ${file.name} 已选择`);
}

function handleDragChange(file: any) {
  ElMessage.success(`文件 ${file.name} 已拖入`);
}

function handleRemove(file: any) {
  ElMessage.info(`文件 ${file.name} 已移除`);
}
</script>

<style lang="scss" scoped>
.upload-demo {
  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .upload-section {
    margin-bottom: 20px;

    h4 {
      margin-bottom: 12px;
      font-size: 14px;
      font-weight: 500;
      color: #333;
    }
  }
}
</style>
