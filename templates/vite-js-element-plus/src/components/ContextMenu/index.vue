<template>
  <Teleport to="body">
    <Transition name="context-menu-fade">
      <div
        v-if="contextMenuStore.visible"
        class="context-menu-container"
        :style="{ top: contextMenuStore.y + 'px', left: contextMenuStore.x + 'px' }"
        @click.stop
      >
        <ul class="context-menu-list">
          <li
            v-for="(item, index) in contextMenuStore.menuItems"
            :key="item.command + index"
            class="context-menu-item"
            :class="{ 'is-disabled': item.disabled, 'is-divided': item.divided }"
            @click="handleMenuClick(item)"
          >
            <el-icon v-if="item.icon">
              <component :is="item.icon" />
            </el-icon>
            <span>{{ item.label }}</span>
          </li>
        </ul>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import { useContextMenuStore } from '@/stores/contextMenu';
import { useRouter } from 'vue-router';
import { useTagsViewStore } from '@/stores/tagsView';

interface MenuItem {
  label: string;
  icon?: string;
  command: string;
  disabled?: boolean;
  divided?: boolean;
}

const props = defineProps<{
  menuItems: MenuItem[];
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'command', command: string): void;
}>();

const contextMenuStore = useContextMenuStore();
const tagsViewStore = useTagsViewStore();
const router = useRouter();

function handleMenuClick(item: MenuItem) {
  if (item.disabled) return;

  emit('command', item.command);
  contextMenuStore.hideMenu();
}

function handleClickOutside(event: MouseEvent) {
  const menuElement = document.querySelector('.context-menu-container');
  if (menuElement && !menuElement.contains(event.target as Node)) {
    contextMenuStore.hideMenu();
    emit('close');
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});
</script>

<style lang="scss" scoped>
.context-menu-container {
  position: fixed;
  z-index: 9999;
  min-width: 140px;
  padding: 6px 0;
  background: #fff;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.context-menu-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.context-menu-item {
  display: flex;
  align-items: center;
  padding: 8px 16px;
  font-size: 14px;
  color: #606266;
  cursor: pointer;
  transition: background-color 0.2s;

  .el-icon {
    margin-right: 8px;
    font-size: 16px;
  }

  &:hover:not(.is-disabled) {
    background: #ecf5ff;
    color: #409eff;
  }

  &.is-disabled {
    color: #c0c4cc;
    cursor: not-allowed;
  }

  &.is-divided {
    margin-top: 6px;
    padding-top: 6px;
    border-top: 1px solid #ebeef5;
  }
}

.context-menu-fade-enter-active,
.context-menu-fade-leave-active {
  transition: opacity 0.2s ease;
}

.context-menu-fade-enter-from,
.context-menu-fade-leave-to {
  opacity: 0;
}
</style>
