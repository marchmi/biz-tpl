import router from './index';
import { useUserStore } from '@/stores/user';
import { ElMessage } from 'element-plus';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';

NProgress.configure({ showSpinner: false });

const whiteList = ['/login', '/404', '/401'];

export function setupPermission(router: any) {
  router.beforeEach(async (to: any, from: any, next: any) => {
    NProgress.start();

    const userStore = useUserStore();
    const hasToken = userStore.token;

    if (hasToken) {
      if (to.path === '/login') {
        next({ path: '/' });
        NProgress.done();
      } else {
        const hasRoles = userStore.roles && userStore.roles.length > 0;
        if (hasRoles) {
          next();
        } else {
          try {
            await userStore.getUserInfo();
            const accessRoutes = await userStore.generateRoutes();
            accessRoutes.forEach((route: any) => {
              router.addRoute(route);
            });
            next({ ...to, replace: true });
          } catch (error) {
            console.error('获取用户信息失败:', error);
            ElMessage.error('获取用户信息失败，请重新登录');
            await userStore.logout();
            next(`/login?redirect=${to.path}`);
            NProgress.done();
          }
        }
      }
    } else {
      if (whiteList.includes(to.path)) {
        next();
      } else {
        next(`/login?redirect=${to.path}`);
        NProgress.done();
      }
    }
  });

  router.afterEach((to: any) => {
    NProgress.done();
    document.title = to.meta.title || import.meta.env.VITE_APP_TITLE;
  });

  router.onError((error: any) => {
    NProgress.done();
    console.error('路由错误:', error);
    ElMessage.error('路由发生错误');
  });
}
