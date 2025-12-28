import { request } from '@/utils/request';
import type { UserInfo } from '@/types';

export interface UserListParams {
  page?: number;
  pageSize?: number;
  username?: string;
  nickname?: string;
  status?: string;
}

export interface UserListResult {
  code: number;
  data: {
    list: UserInfo[];
    total: number;
    page: number;
    pageSize: number;
  };
  message: string;
}

export function getUserInfo(): Promise<any> {
  return request({
    url: '/api/user/info',
    method: 'get'
  });
}

export function getUserList(params: UserListParams): Promise<UserListResult> {
  return request({
    url: '/api/user/list',
    method: 'get',
    params
  });
}

export function getUserDetail(id: number): Promise<any> {
  return request({
    url: `/api/user/${id}`,
    method: 'get'
  });
}

export function createUser(data: any): Promise<any> {
  return request({
    url: '/api/user',
    method: 'post',
    data
  });
}

export function updateUser(id: number, data: any): Promise<any> {
  return request({
    url: `/api/user/${id}`,
    method: 'put',
    data
  });
}

export function deleteUser(id: number): Promise<any> {
  return request({
    url: `/api/user/${id}`,
    method: 'delete'
  });
}

export function updateUserStatus(id: number, status: string): Promise<any> {
  return request({
    url: `/api/user/${id}/status`,
    method: 'put',
    data: { status }
  });
}

export function resetUserPassword(id: number, password: string): Promise<any> {
  return request({
    url: `/api/user/${id}/password`,
    method: 'put',
    data: { password }
  });
}
