import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { AppState } from '@/types';

export const useAppStore = defineStore(
  'app',
  () => {
    const sidebarCollapsed = ref(false);
    const sidebarWidth = ref(220);
    const collapsedWidth = ref(54);
    const device = ref<'desktop' | 'mobile'>('desktop');
    const language = ref('zh-cn');
    const theme = ref<'light' | 'dark'>('light');

    function initApp() {
      const savedSidebarCollapsed = localStorage.getItem('sidebarCollapsed');
      const savedLanguage = localStorage.getItem('language');
      const savedTheme = localStorage.getItem('theme');

      if (savedSidebarCollapsed) {
        sidebarCollapsed.value = savedSidebarCollapsed === 'true';
      }
      if (savedLanguage) {
        language.value = savedLanguage;
      }
      if (savedTheme) {
        theme.value = savedTheme as 'light' | 'dark';
      }

      handleResize();
      window.addEventListener('resize', handleResize);
    }

    function handleResize() {
      const width = window.innerWidth;
      if (width < 992) {
        device.value = 'mobile';
        sidebarCollapsed.value = true;
      } else {
        device.value = 'desktop';
      }
    }

    function toggleSidebar() {
      sidebarCollapsed.value = !sidebarCollapsed.value;
      localStorage.setItem('sidebarCollapsed', String(sidebarCollapsed.value));
    }

    function setLanguage(lang: string) {
      language.value = lang;
      localStorage.setItem('language', lang);
    }

    function setTheme(newTheme: 'light' | 'dark') {
      theme.value = newTheme;
      localStorage.setItem('theme', newTheme);
      document.documentElement.classList.toggle('dark', newTheme === 'dark');
    }

    return {
      sidebarCollapsed,
      sidebarWidth,
      collapsedWidth,
      device,
      language,
      theme,
      initApp,
      toggleSidebar,
      setLanguage,
      setTheme
    };
  },
  {
    persist: {
      key: 'app-store',
      paths: ['sidebarCollapsed', 'language', 'theme']
    }
  }
);
