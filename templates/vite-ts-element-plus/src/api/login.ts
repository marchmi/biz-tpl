import { request } from '@/utils/request';

export interface LoginParams {
  username: string;
  password: string;
}

export interface LoginResult {
  code: number;
  data: {
    token: string;
    userInfo: {
      id: number;
      username: string;
      nickname: string;
      avatar: string;
      roles: string[];
      permissions: string[];
    };
  };
  message: string;
}

export function login(data: LoginParams): Promise<LoginResult> {
  return request({
    url: '/api/login',
    method: 'post',
    data
  });
}

export function logout(): Promise<any> {
  return request({
    url: '/api/logout',
    method: 'post'
  });
}

export function getCaptcha(): Promise<any> {
  return request({
    url: '/api/captcha',
    method: 'get'
  });
}
