<template>
  <div class="main-layout">
    <Sidebar />
    <div class="main-container" :class="{ 'is-collapsed': appStore.sidebarCollapsed }">
      <Navbar />
      <TagsView />
      <MainContent />
    </div>
    <ContextMenu />
  </div>
</template>

<script setup lang="ts">
import Sidebar from './components/Sidebar.vue';
import Navbar from './components/Navbar.vue';
import TagsView from './components/TagsView.vue';
import MainContent from './components/MainContent.vue';
import ContextMenu from '@/components/ContextMenu/index.vue';
import { useAppStore } from '@/stores/app';

const appStore = useAppStore();
</script>

<style lang="scss" scoped>
.main-layout {
  display: flex;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.main-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: margin-left 0.3s;

  &.is-collapsed {
    margin-left: 54px;
  }
}
</style>
