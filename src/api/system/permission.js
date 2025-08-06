import request from '@/utils/request'

export function getTree() {
  return request({
    url: '/user-service/permission/tree',
    method: 'get'
  })
}

export function getRoleBindPermission(roleId) {
  return request({
    url: '/user-service/permission/getRoleBindPermission/' + roleId,
    method: 'get'
  })
}

export function add(data) {
  return request({
    url: '/user-service/permission/add',
    method: 'post',
    data
  })
}
