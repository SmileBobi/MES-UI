import request from '@/utils/request'

export function getRoleList() {
  return request({
    url: '/user-service/role/getRoleList',
    method: 'get'
  })
}

export function getUserBindRole(userId) {
  return request({
    url: '/user-service/role/getUserBindRole/' + userId,
    method: 'get'
  })
}

export function authorizationPermission(data) {
  return request({
    url: '/user-service/role/authorizationPermission',
    method: 'post',
    data
  })
}

export function pageQuery(data) {
  return request({
    url: '/user-service/role/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/user-service/role/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/user-service/role/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/user-service/role/delete',
    method: 'post',
    params: data
  })
}
