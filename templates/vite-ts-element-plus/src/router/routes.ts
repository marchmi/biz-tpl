import { RouteRecordRaw } from 'vue-router';

export const constantRoutes: RouteRecordRaw[] = [
  {
    path: '/redirect',
    component: () => import('@/layout/MainLayout.vue'),
    meta: { hidden: true },
    children: [
      {
        path: '/redirect/:path(.*)',
        component: () => import('@/views/redirect/index.vue')
      }
    ]
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录', hidden: true }
  },
  {
    path: '/404',
    name: '404',
    component: () => import('@/views/error/404.vue'),
    meta: { title: '404', hidden: true }
  },
  {
    path: '/401',
    name: '401',
    component: () => import('@/views/error/401.vue'),
    meta: { title: '401', hidden: true }
  },
  {
    path: '/',
    component: () => import('@/layout/MainLayout.vue'),
    redirect: '/dashboard',
    name: 'Root',
    meta: {
      title: '首页',
      icon: 'HomeFilled'
    },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: {
          title: '仪表盘',
          icon: 'Odometer',
          affix: true
        }
      }
    ]
  },
  {
    path: '/components',
    component: () => import('@/layout/MainLayout.vue'),
    redirect: '/components/form',
    name: 'Components',
    meta: {
      title: '组件示例',
      icon: 'Menu'
    },
    children: [
      {
        path: 'form',
        name: 'FormDemo',
        component: () => import('@/views/components/form/index.vue'),
        meta: {
          title: '表单组件',
          icon: 'Document'
        }
      },
      {
        path: 'table',
        name: 'TableDemo',
        component: () => import('@/views/components/table/index.vue'),
        meta: {
          title: '表格组件',
          icon: 'Grid'
        }
      },
      {
        path: 'dialog',
        name: 'DialogDemo',
        component: () => import('@/views/components/dialog/index.vue'),
        meta: {
          title: '弹窗组件',
          icon: 'Window'
        }
      },
      {
        path: 'upload',
        name: 'UploadDemo',
        component: () => import('@/views/components/upload/index.vue'),
        meta: {
          title: '上传组件',
          icon: 'Upload'
        }
      }
    ]
  },
  {
    path: '/system',
    component: () => import('@/layout/MainLayout.vue'),
    redirect: '/system/user',
    name: 'System',
    meta: {
      title: '系统管理',
      icon: 'Setting'
    },
    children: [
      {
        path: 'user',
        name: 'User',
        component: () => import('@/views/system/user/index.vue'),
        meta: {
          title: '用户管理',
          icon: 'User'
        }
      },
      {
        path: 'role',
        name: 'Role',
        component: () => import('@/views/system/role/index.vue'),
        meta: {
          title: '角色管理',
          icon: 'UserFilled'
        }
      },
      {
        path: 'menu',
        name: 'Menu',
        component: () => import('@/views/system/menu/index.vue'),
        meta: {
          title: '菜单管理',
          icon: 'List'
        }
      },
      {
        path: 'dict',
        name: 'Dict',
        component: () => import('@/views/system/dict/index.vue'),
        meta: {
          title: '字典管理',
          icon: 'Collection'
        }
      }
    ]
  },
  {
    path: '/example',
    component: () => import('@/layout/MainLayout.vue'),
    redirect: '/example/table',
    name: 'Example',
    meta: {
      title: '综合示例',
      icon: 'Management'
    },
    children: [
      {
        path: 'table',
        name: 'ExampleTable',
        component: () => import('@/views/example/table/index.vue'),
        meta: {
          title: '表格示例',
          icon: 'Table'
        }
      },
      {
        path: 'form',
        name: 'ExampleForm',
        component: () => import('@/views/example/form/index.vue'),
        meta: {
          title: '表单示例',
          icon: 'Form'
        }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/404',
    meta: { hidden: true }
  }
];
