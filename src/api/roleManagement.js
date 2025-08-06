import request from '@/utils/request'

export function getList(data) {
  return request({
    url: '/api/role/list',
    method: 'post',
    data,
  })
}

export function pageQuery(data) {
  return request({
    url: '/api/role/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/api/role/add',
    method: 'post',
    data
  })
}

export function doEdit(data) {
  return request({
    url: '/roleManagement/doEdit',
    method: 'post',
    data,
  })
}

export function doDelete(data) {
  return request({
    url: '/roleManagement/doDelete',
    method: 'post',
    data,
  })
}
