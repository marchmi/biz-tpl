import { request } from '@/utils/request';

export function login(data) {
  return request({
    url: '/api/login',
    method: 'post',
    data
  });
}

export function logout() {
  return request({
    url: '/api/logout',
    method: 'post'
  });
}

export function getCaptcha() {
  return request({
    url: '/api/captcha',
    method: 'get'
  });
}
