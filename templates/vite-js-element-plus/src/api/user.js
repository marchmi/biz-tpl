import { request } from '@/utils/request';

export function getUserInfo() {
  return request({
    url: '/api/user/info',
    method: 'get'
  });
}

export function getUserList(params) {
  return request({
    url: '/api/user/list',
    method: 'get',
    params
  });
}

export function getUserDetail(id) {
  return request({
    url: `/api/user/${id}`,
    method: 'get'
  });
}

export function createUser(data) {
  return request({
    url: '/api/user',
    method: 'post',
    data
  });
}

export function updateUser(id, data) {
  return request({
    url: `/api/user/${id}`,
    method: 'put',
    data
  });
}

export function deleteUser(id) {
  return request({
    url: `/api/user/${id}`,
    method: 'delete'
  });
}

export function updateUserStatus(id, status) {
  return request({
    url: `/api/user/${id}/status`,
    method: 'put',
    data: { status }
  });
}

export function resetUserPassword(id, password) {
  return request({
    url: `/api/user/${id}/password`,
    method: 'put',
    data: { password }
  });
}
