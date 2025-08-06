import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/workshop/pageQuery',
    method: 'post',
    data
  })
}

export function allWorkshop() {
  return request({
    url: '/center-service/workshop/allWorkshop',
    method: 'get'
  })
}

export function add(data) {
  return request({
    url: '/center-service/workshop/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/workshop/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/workshop/delete',
    method: 'post',
    params: data
  })
}
export function batchHandle(data) {
  return request({
    url: '/center-service/workshop/batchHandle',
    method: 'post',
    data
  })
}
