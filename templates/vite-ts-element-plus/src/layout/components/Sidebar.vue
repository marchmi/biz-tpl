<template>
  <el-container class="sidebar-container">
    <el-aside :width="appStore.sidebarCollapsed ? '54px' : '220px'" class="sidebar-aside">
      <div class="logo-container">
        <img src="@/assets/logo.svg" alt="logo" class="logo" v-if="!appStore.sidebarCollapsed" />
        <img src="@/assets/logo.svg" alt="logo" class="logo-small" v-else />
        <span v-if="!appStore.sidebarCollapsed" class="title">{{ title }}</span>
      </div>

      <el-scrollbar class="sidebar-scrollbar">
        <el-menu
          :default-active="currentRoute"
          :collapse="appStore.sidebarCollapsed"
          :collapse-transition="false"
          :unique-opened="true"
          background-color="transparent"
          text-color="#fff"
          active-text-color="#409eff"
        >
          <template v-for="route in menuItems" :key="route.path">
            <el-sub-menu v-if="route.children && route.children.length > 0" :index="route.path">
              <template #title>
                <el-icon v-if="route.icon">
                  <component :is="route.icon" />
                </el-icon>
                <span>{{ route.title }}</span>
              </template>
              <el-menu-item
                v-for="child in route.children"
                :key="child.path"
                :index="child.path"
                @click="handleMenuClick(child)"
              >
                <el-icon v-if="child.icon">
                  <component :is="child.icon" />
                </el-icon>
                <span>{{ child.title }}</span>
              </el-menu-item>
            </el-sub-menu>
            <el-menu-item v-else :index="route.path" @click="handleMenuClick(route)">
              <el-icon v-if="route.icon">
                <component :is="route.icon" />
              </el-icon>
              <span>{{ route.title }}</span>
            </el-menu-item>
          </template>
        </el-menu>
      </el-scrollbar>
    </el-aside>
  </el-container>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAppStore } from '@/stores/app';
import { useUserStore } from '@/stores/user';

const route = useRoute();
const router = useRouter();
const appStore = useAppStore();
const userStore = useUserStore();

const title = import.meta.env.VITE_APP_TITLE || 'Vue3 Admin';

const currentRoute = computed(() => route.path);
const menuItems = computed(() => userStore.getMenuItems());

function handleMenuClick(menu: any) {
  if (menu.path !== route.path) {
    router.push(menu.path);
  }
}
</script>

<style lang="scss" scoped>
.sidebar-container {
  height: 100%;
  background: linear-gradient(180deg, #1a1a2e 0%, #16213e 100%);
}

.sidebar-aside {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  transition: width 0.3s;
}

.logo-container {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 54px;
  padding: 0 16px;
  background: rgba(255, 255, 255, 0.05);
  overflow: hidden;

  .logo {
    width: 32px;
    height: 32px;
    margin-right: 12px;
  }

  .logo-small {
    width: 28px;
    height: 28px;
  }

  .title {
    font-size: 16px;
    font-weight: 600;
    color: #fff;
    white-space: nowrap;
  }
}

.sidebar-scrollbar {
  flex: 1;
  overflow-x: hidden;
  overflow-y: auto;

  :deep(.el-menu) {
    border-right: none;
  }

  :deep(.el-menu-item),
  :deep(.el-sub-menu__title) {
    color: rgba(255, 255, 255, 0.8);

    &:hover {
      background: rgba(255, 255, 255, 0.1);
    }
  }

  :deep(.el-menu-item.is-active) {
    background: linear-gradient(90deg, rgba(64, 158, 255, 0.2) 0%, transparent 100%);
  }
}
</style>
