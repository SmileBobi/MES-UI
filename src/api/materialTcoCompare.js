import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/materialModelComparison/pageQuery',
    method: 'post',
    data
  })
}
export function add(data) {
  return request({
    url: '/center-service/center/materialModelComparison/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/materialModelComparison/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/materialModelComparison/delete',
    method: 'post',
    params: data
  })
}
export function batchHandle(data) {
  return request({
    url: '/center-service/center/materialModelComparison/handle',
    method: 'post',
    data
  })
}
