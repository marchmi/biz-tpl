<template>
  <router-view />
</template>

<script setup lang="ts">
import { useAppStore } from '@/stores/app';
import { useUserStore } from '@/stores/user';
import { onMounted } from 'vue';

const appStore = useAppStore();
const userStore = useUserStore();

onMounted(() => {
  appStore.initApp();
  userStore.initUser();
});
</script>

<style lang="scss" scoped>
#app {
  width: 100%;
  height: 100vh;
}
</style>
