import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/user-service/user/userManage/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/user-service/user/userManage/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/user-service/user/userManage/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/user-service/user/userManage/delete',
    method: 'post',
    params: data
  })
}

export function authorizationRole(data) {
  return request({
    url: '/user-service/user/userManage/authorizationRole',
    method: 'post',
    data
  })
}

export function batchHandle(data) {
  return request({
    url: '/user-service/user/userManage/batchHandle',
    method: 'post',
    data
  })
}
