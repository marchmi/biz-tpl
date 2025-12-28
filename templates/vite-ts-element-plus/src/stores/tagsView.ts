import { defineStore } from 'pinia';
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import type { TabItem } from '@/types';

export const useTagsViewStore = defineStore(
  'tagsView',
  () => {
    const visitedViews = ref<TabItem[]>([]);
    const cachedViews = ref<string[]>([]);

    const route = useRoute();

    function addVisitedView(view: any) {
      if (visitedViews.value.some((v) => v.path === view.path)) {
        return;
      }

      visitedViews.value.push({
        name: view.name,
        path: view.path,
        fullPath: view.fullPath,
        title: view.meta?.title || 'no-title',
        icon: view.meta?.icon,
        affix: view.meta?.affix,
        keepAlive: view.meta?.keepAlive ?? true
      });

      if (view.meta?.affix) {
        return;
      }

      if (cachedViews.value.includes(view.name)) {
        return;
      }

      if (view.meta?.keepAlive !== false) {
        cachedViews.value.push(view.name);
      }
    }

    function addCachedView(view: any) {
      if (cachedViews.value.includes(view.name)) {
        return;
      }
      if (view.meta?.keepAlive !== false) {
        cachedViews.value.push(view.name);
      }
    }

    function addView(view: any) {
      addVisitedView(view);
      addCachedView(view);
    }

    function delVisitedView(view: TabItem) {
      const index = visitedViews.value.findIndex((v) => v.path === view.path);
      if (index > -1) {
        visitedViews.value.splice(index, 1);
      }
    }

    function delCachedView(view: TabItem) {
      const index = cachedViews.value.indexOf(view.name);
      if (index > -1) {
        cachedViews.value.splice(index, 1);
      }
    }

    function delView(view: TabItem) {
      delVisitedView(view);
      delCachedView(view);
      return {
        visitedViews: [...visitedViews.value],
        cachedViews: [...cachedViews.value]
      };
    }

    function delOtherViews(view: TabItem) {
      visitedViews.value = visitedViews.value.filter(
        (v) => v.affix || v.path === view.path
      );
      cachedViews.value = cachedViews.value.filter((name) => name === view.name);
    }

    function delAllViews() {
      visitedViews.value = visitedViews.value.filter((v) => v.affix);
      cachedViews.value = [];
    }

    function updateVisitedView(view: TabItem) {
      for (let i = 0; i < visitedViews.value.length; i++) {
        if (visitedViews.value[i].path === view.path) {
          visitedViews.value[i] = { ...visitedViews.value[i], ...view };
          break;
        }
      }
    }

    function initTags() {
      const affixTags: TabItem[] = [];
      const routes = import('@/router/routes').then(m => m.constantRoutes);

      routes.then((routeModules) => {
        routeModules.forEach((route) => {
          if (route.meta?.affix) {
            addVisitedView({
              name: route.name,
              path: route.path,
              meta: route.meta
            });
          }
        });
      });
    }

    return {
      visitedViews,
      cachedViews,
      addVisitedView,
      addCachedView,
      addView,
      delVisitedView,
      delCachedView,
      delView,
      delOtherViews,
      delAllViews,
      updateVisitedView,
      initTags
    };
  },
  {
    persist: {
      key: 'tags-view-store'
    }
  }
);
