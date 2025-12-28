<template>
  <div class="breadcrumb-container">
    <el-breadcrumb :separator-icon="ArrowRight">
      <transition-group name="breadcrumb">
        <el-breadcrumb-item v-for="(item, index) in breadcrumbs" :key="item.path">
          <span v-if="item.redirect === 'noRedirect' || index === breadcrumbs.length - 1" class="no-redirect">
            {{ item.meta.title }}
          </span>
          <a v-else @click.prevent="handleLink(item)">{{ item.meta.title }}</a>
        </el-breadcrumb-item>
      </transition-group>
    </el-breadcrumb>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ArrowRight } from '@element-plus/icons-vue';

const route = useRoute();
const router = useRouter();
const breadcrumbs = ref<any[]>([]);

function getBreadcrumb() {
  const matched = route.matched.filter((item) => item.meta && item.meta.title);

  breadcrumbs.value = matched.filter((item) => {
    return item.meta && item.meta.title && item.meta.breadcrumb !== false;
  });
}

function handleLink(item: any) {
  const { redirect, path } = item;
  if (redirect) {
    router.push(redirect);
  } else {
    router.push(path);
  }
}

watch(
  () => route.path,
  () => {
    getBreadcrumb();
  },
  { immediate: true }
);
</script>

<style lang="scss" scoped>
.breadcrumb-container {
  display: inline-block;

  .no-redirect {
    color: #999;
    cursor: text;
  }

  a {
    color: #333;
    font-weight: normal;

    &:hover {
      color: #409eff;
    }
  }
}
</style>
