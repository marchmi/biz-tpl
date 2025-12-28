import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { RouteMeta } from '@/types';

interface ContextMenuItem {
  label: string;
  icon?: string;
  command: string;
  disabled?: boolean;
  divided?: boolean;
}

interface ContextMenuState {
  visible: boolean;
  x: number;
  y: number;
  menuItems: ContextMenuItem[];
  targetRoute?: RouteMeta;
}

export const useContextMenuStore = defineStore(
  'contextMenu',
  () => {
    const visible = ref(false);
    const x = ref(0);
    const y = ref(0);
    const menuItems = ref<ContextMenuItem[]>([]);
    const targetRoute = ref<RouteMeta>();

    function showMenu(event: MouseEvent, items: ContextMenuItem[], route?: RouteMeta) {
      event.preventDefault();
      event.stopPropagation();

      x.value = event.clientX;
      y.value = event.clientY;
      menuItems.value = items;
      targetRoute.value = route;
      visible.value = true;

      document.addEventListener('click', handleClickOutside);
    }

    function hideMenu() {
      visible.value = false;
      menuItems.value = [];
      targetRoute.value = undefined;
      document.removeEventListener('click', handleClickOutside);
    }

    function handleClickOutside(event: MouseEvent) {
      const menuElement = document.querySelector('.context-menu-container');
      if (menuElement && !menuElement.contains(event.target as Node)) {
        hideMenu();
      }
    }

    function getTabContextMenuItems(route: RouteMeta): ContextMenuItem[] {
      return [
        { label: '刷新', icon: 'Refresh', command: 'refresh', disabled: false },
        { label: '关闭', icon: 'Close', command: 'close', disabled: false },
        { label: '关闭其他', icon: 'CircleClose', command: 'closeOthers', disabled: false },
        { label: '关闭所有', icon: 'Remove', command: 'closeAll', divided: true, disabled: false }
      ];
    }

    function getSidebarContextMenuItems(route: RouteMeta): ContextMenuItem[] {
      return [
        { label: '刷新', icon: 'Refresh', command: 'refresh', disabled: false },
        { label: '在新标签页打开', icon: 'Link', command: 'openInNewTab', disabled: false }
      ];
    }

    return {
      visible,
      x,
      y,
      menuItems,
      targetRoute,
      showMenu,
      hideMenu,
      getTabContextMenuItems,
      getSidebarContextMenuItems
    };
  },
  {
    persist: false
  }
);
