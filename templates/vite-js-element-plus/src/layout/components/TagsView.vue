<template>
  <div class="tags-view-container">
    <el-scrollbar class="tags-view-wrapper" @wheel.prevent="handleScroll">
      <router-link
        v-for="tag in visitedViews"
        :key="tag.path"
        :to="{ path: tag.path, query: tag.query }"
        :class="['tags-view-item', { active: isActive(tag) }]"
        @click.middle="closeTag(tag)"
        @contextmenu.prevent="openMenu(tag, $event)"
      >
        {{ tag.title }}
        <el-icon v-if="!tag.affix" class="close-icon" @click.prevent.stop="closeTag(tag)">
          <Close />
        </el-icon>
      </router-link>
    </el-scrollbar>

    <el-dropdown trigger="click" @command="(command) => handleCommand(command, $event)">
      <el-icon class="more-icon"><MoreFilled /></el-icon>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item command="refresh">
            <el-icon><Refresh /></el-icon>
            刷新
          </el-dropdown-item>
          <el-dropdown-item command="closeOthers">
            <el-icon><CircleClose /></el-icon>
            关闭其他
          </el-dropdown-item>
          <el-dropdown-item command="closeAll">
            <el-icon><Remove /></el-icon>
            关闭所有
          </el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>

    <ContextMenu
      v-if="contextMenuVisible"
      :style="{ top: contextMenuY + 'px', left: contextMenuX + 'px' }"
      :menu-items="menuItems"
      @close="contextMenuVisible = false"
      @command="handleContextMenuCommand"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useTagsViewStore } from '@/stores/tagsView';
import { useContextMenuStore } from '@/stores/contextMenu';
import type { TabItem } from '@/types';
import ContextMenu from '@/components/ContextMenu/index.vue';

const route = useRoute();
const router = useRouter();
const tagsViewStore = useTagsViewStore();
const contextMenuStore = useContextMenuStore();

const contextMenuVisible = ref(false);
const contextMenuX = ref(0);
const contextMenuY = ref(0);
const currentTag = ref<TabItem | null>(null);

const visitedViews = computed(() => tagsViewStore.visitedViews);
const menuItems = computed(() => {
  if (currentTag.value) {
    return contextMenuStore.getTabContextMenuItems(currentTag.value.meta as any);
  }
  return [];
});

function isActive(tag: TabItem): boolean {
  return tag.path === route.path;
}

function addTags() {
  if (route.name) {
    tagsViewStore.addView(route);
  }
}

function closeTag(view: TabItem) {
  const { visitedViews } = tagsViewStore.delView(view);
  if (isActive(view)) {
    toLastView(visitedViews, view);
  }
}

function toLastView(visitedViews: TabItem[], view: TabItem) {
  const latestView = visitedViews.slice(-1)[0];
  if (latestView) {
    router.push(latestView.fullPath);
  } else {
    router.push('/');
  }
}

function openMenu(tag: TabItem, e: MouseEvent) {
  e.preventDefault();
  e.stopPropagation();
  currentTag.value = tag;
  contextMenuX.value = e.clientX;
  contextMenuY.value = e.clientY;
  contextMenuVisible.value = true;
}

function handleContextMenuCommand(command: string) {
  contextMenuVisible.value = false;
  if (!currentTag.value) return;

  switch (command) {
    case 'refresh':
      const { fullPath } = currentTag.value;
      router.replace({ path: '/redirect' + fullPath });
      break;
    case 'close':
      closeTag(currentTag.value);
      break;
    case 'closeOthers':
      tagsViewStore.delOtherViews(currentTag.value);
      break;
    case 'closeAll':
      tagsViewStore.delAllViews();
      router.push('/');
      break;
  }
}

function handleCommand(command: string) {
  switch (command) {
    case 'refresh':
      const { fullPath } = route;
      router.replace({ path: '/redirect' + fullPath });
      break;
    case 'closeOthers':
      tagsViewStore.delOtherViews({ path: route.path } as TabItem);
      break;
    case 'closeAll':
      tagsViewStore.delAllViews();
      router.push('/');
      break;
  }
}

function handleScroll(e: WheelEvent) {
  const wrapper = document.querySelector('.tags-view-wrapper');
  if (wrapper) {
    wrapper.scrollLeft += e.deltaY;
  }
}

watch(
  () => route.path,
  () => {
    addTags();
  },
  { immediate: true }
);

onMounted(() => {
  tagsViewStore.initTags();
});
</script>

<style lang="scss" scoped>
.tags-view-container {
  display: flex;
  align-items: center;
  height: 34px;
  padding: 0 10px;
  background: #fff;
  border-bottom: 1px solid #d8dce5;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.12), 0 0 3px 0 rgba(0, 0, 0, 0.04);
}

.tags-view-wrapper {
  flex: 1;
  overflow-x: auto;
  overflow-y: hidden;
  white-space: nowrap;

  &::-webkit-scrollbar {
    display: none;
    height: 0;
  }
}

.tags-view-item {
  display: inline-flex;
  align-items: center;
  position: relative;
  height: 26px;
  padding: 0 8px;
  margin-right: 5px;
  font-size: 12px;
  color: #666;
  background: #fff;
  border: 1px solid #d8dce5;
  border-radius: 3px;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    color: #409eff;
  }

  &.active {
    color: #409eff;
    background-color: #e6f7ff;
    border-color: #409eff;

    &::before {
      content: '';
      position: relative;
      display: inline-block;
      width: 8px;
      height: 8px;
      margin-right: 4px;
      background: #409eff;
      border-radius: 50%;
    }
  }

  .close-icon {
    width: 16px;
    height: 16px;
    margin-left: 4px;
    border-radius: 50%;
    text-align: center;
    transition: all 0.3s cubic-bezier(0.645, 0.045, 0.355, 1);

    &:hover {
      background: #b4bccc;
      color: #fff;
    }
  }
}

.more-icon {
  padding: 0 10px;
  font-size: 16px;
  cursor: pointer;

  &:hover {
    color: #409eff;
  }
}
</style>
