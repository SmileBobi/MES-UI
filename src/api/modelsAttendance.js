import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/models/attendance/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/models/attendance/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/models/attendance/edit',
    method: 'post',
    data
  })
}

export function del(params) {
  return request({
    noErrorMessage: true,
    url: '/center-service/models/attendance/delete',
    method: 'post',
    params: params
  })
}

export function audit(params) {
  return request({
    noErrorMessage: true,
    url: '/center-service/models/attendance/audit',
    method: 'post',
    params: params
  })
}

export function cancelAudit(params) {
  return request({
    noErrorMessage: true,
    url: '/center-service/models/attendance/cancelAudit',
    method: 'post',
    params: params
  })
}

export function detail(data) {
  return request({
    noLoading: true,
    url: '/center-service/models/attendance/detail',
    method: 'post',
    data
  })
}
