import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/custom/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/custom/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/custom/edit',
    method: 'post',
    data
  })
}

export function queryAllCustomids() {
  return request({
    url: '/center-service/center/custom/queryAllCustomids',
    method: 'get'
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/custom/delete',
    method: 'post',
    params: data
  })
}

export function audit(params) {
  return request({
    noErrorMessage: true,
    url: '/center-service/center/custom/audit',
    method: 'post',
    params: params
  })
}

export function cancelAudit(params) {
  return request({
    noErrorMessage: true,
    url: '/center-service/center/custom/cancelAudit',
    method: 'post',
    params: params
  })
}
