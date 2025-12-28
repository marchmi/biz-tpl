import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { constantRoutes } from '@/router/routes';
import type { RouteRecordRaw, MenuItem } from '@/types';

export const useUserStore = defineStore(
  'user',
  () => {
    const token = ref(localStorage.getItem('token') || '');
    const userInfo = ref({
      id: 0,
      username: 'Admin',
      nickname: '超级管理员',
      avatar: 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png',
      roles: ['admin'],
      permissions: ['*']
    });
    const asyncRoutes = ref<RouteRecordRaw[]>([]);

    const roles = computed(() => userInfo.value.roles);
    const permissions = computed(() => userInfo.value.permissions);

    function initUser() {
      if (token.value) {
        getUserInfo();
      }
    }

    async function login(username: string, password: string) {
      try {
        const res: any = await import('@/api/login').then(m => m.login({ username, password }));
        token.value = res.data.token;
        localStorage.setItem('token', res.data.token);
        await getUserInfo();
        return res;
      } catch (error) {
        throw error;
      }
    }

    async function getUserInfo() {
      try {
        const res: any = await import('@/api/user').then(m => m.getUserInfo());
        userInfo.value = res.data;
        return res;
      } catch (error) {
        throw error;
      }
    }

    async function generateRoutes() {
      const accessedRoutes = filterAsyncRoutes([...constantRoutes], roles.value);
      asyncRoutes.value = accessedRoutes;
      return accessedRoutes;
    }

    function filterAsyncRoutes(routes: RouteRecordRaw[], roles: string[]) {
      const res: RouteRecordRaw[] = [];

      routes.forEach((route) => {
        const tmp = { ...route };
        if (hasPermission(roles, tmp)) {
          if (tmp.children) {
            tmp.children = filterAsyncRoutes(tmp.children, roles);
          }
          if (tmp.children && tmp.children.length === 0) {
            delete tmp.children;
          }
          res.push(tmp);
        }
      });

      return res;
    }

    function hasPermission(roles: string[], route: RouteRecordRaw) {
      if (route.meta && route.meta.permission) {
        return roles.some((role) => route.meta?.permission?.includes(role));
      }
      return true;
    }

    function getMenuItems(): MenuItem[] {
      const menus: MenuItem[] = [];

      const parseRoute = (routes: RouteRecordRaw[], parentPath = '') => {
        routes.forEach((route) => {
          if (route.meta && route.meta.hidden !== true) {
            const fullPath = parentPath + (route.path.startsWith('/') ? route.path : '/' + route.path);
            const menuItem: MenuItem = {
              path: fullPath,
              name: route.name as string,
              title: route.meta.title,
              icon: route.meta.icon,
              meta: route.meta,
              children: []
            };

            if (route.children && route.children.length > 0) {
              parseRoute(route.children, fullPath);
            }

            if (route.children && route.children.length > 0) {
              menuItem.children = route.children
                .filter((child) => child.meta && child.meta.hidden !== true)
                .map((child) => {
                  const childPath = fullPath + (child.path.startsWith('/') ? child.path : '/' + child.path);
                  return {
                    path: childPath,
                    name: child.name as string,
                    title: child.meta?.title || '',
                    icon: child.meta?.icon,
                    meta: child.meta
                  };
                });
            }

            if (!route.children || route.children.length === 0) {
              menus.push(menuItem);
            } else if (menus.length > 0 && menus[menus.length - 1].children && menus[menus.length - 1].children!.length > 0) {
            } else {
              menus.push(menuItem);
            }
          }
        });
      };

      parseRoute(asyncRoutes.value.length > 0 ? asyncRoutes.value : constantRoutes);
      return menus;
    }

    async function logout() {
      try {
        await import('@/api/login').then(m => m.logout());
      } catch (error) {
        console.error('退出登录失败:', error);
      } finally {
        token.value = '';
        localStorage.removeItem('token');
        userInfo.value = {
          id: 0,
          username: '',
          nickname: '',
          avatar: '',
          roles: [],
          permissions: []
        };
      }
    }

    function setToken(newToken: string) {
      token.value = newToken;
      localStorage.setItem('token', newToken);
    }

    return {
      token,
      userInfo,
      asyncRoutes,
      roles,
      permissions,
      initUser,
      login,
      getUserInfo,
      generateRoutes,
      getMenuItems,
      logout,
      setToken
    };
  },
  {
    persist: {
      key: 'user-store',
      paths: ['token', 'userInfo']
    }
  }
);
