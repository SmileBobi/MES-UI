import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/inspectNorms/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/inspectNorms/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/inspectNorms/edit',
    method: 'post',
    data
  })
}
export function del(data) {
  return request({
    url: '/center-service/center/inspectNorms/delete',
    method: 'post',
    params: data
  })
}
export function getNorms(data) {
  return request({
    url: '/center-service/center/inspectNorms/getNorms',
    method: 'post',
    params: data
  })
}
