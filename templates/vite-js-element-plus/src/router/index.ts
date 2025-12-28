import { createRouter, createWebHashHistory, createWebHistory, RouteRecordRaw } from 'vue-router';
import { constantRoutes } from './routes';
import { setupPermission } from './permission';
import type { Router } from 'vue-router';

const { VITE_BUILD_TOOL } = import.meta.env;

export const router: Router = createRouter({
  history: VITE_BUILD_TOOL === 'webpack' ? createWebHistory() : createWebHashHistory(),
  routes: constantRoutes,
  scrollBehavior: () => ({ top: 0 })
});

setupPermission(router);

export default router;
