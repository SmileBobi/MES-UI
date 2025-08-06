import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/production/error/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/production/error/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/production/error/edit',
    method: 'post',
    data
  })
}

export function del(params) {
  return request({
    noErrorMessage: true,
    url: '/center-service/production/error/delete',
    method: 'post',
    params: params
  })
}

export function audit(params) {
  return request({
    noErrorMessage: true,
    url: '/center-service/production/error/audit',
    method: 'post',
    params: params
  })
}

export function cancelAudit(params) {
  return request({
    noErrorMessage: true,
    url: '/center-service/production/error/cancelAudit',
    method: 'post',
    params: params
  })
}

export function detail(params) {
  return request({
    url: '/center-service/center/target/detail',
    method: 'post',
    params
  })
}
