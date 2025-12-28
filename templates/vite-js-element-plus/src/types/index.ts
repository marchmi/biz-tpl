export interface RouteRecordRaw {
  path: string;
  name?: string;
  component?: any;
  components?: any;
  redirect?: string;
  children?: RouteRecordRaw[];
  meta?: RouteMeta;
  props?: any;
}

export interface RouteMeta {
  title: string;
  icon?: string;
  hidden?: boolean;
  breadcrumb?: boolean;
  activeMenu?: string;
  noCache?: boolean;
  affix?: boolean;
  keepAlive?: boolean;
  permission?: string[];
}

export interface MenuItem {
  path: string;
  name: string;
  title: string;
  icon?: string;
  children?: MenuItem[];
  redirect?: string;
  meta?: RouteMeta;
}

export type Role = 'admin' | 'editor' | 'visitor';

export interface UserInfo {
  id: number | string;
  username: string;
  nickname: string;
  avatar: string;
  roles: Role[];
  permissions: string[];
}

export interface AppState {
  sidebarCollapsed: boolean;
  sidebarWidth: number;
  device: 'desktop' | 'mobile';
  language: string;
  theme: 'light' | 'dark';
}

export interface TabItem {
  name: string;
  path: string;
  fullPath: string;
  title: string;
  icon?: string;
  affix?: boolean;
  keepAlive?: boolean;
}
