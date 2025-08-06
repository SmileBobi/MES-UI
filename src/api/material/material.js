import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/material/pageQuery',
    method: 'post',
    data
  })
}

export function handle(data) {
  return request({
    url: '/center-service/center/material/handle',
    method: 'post',
    data
  })
}

export function queryAll() {
  return request({
    url: '/center-service/center/material/queryAll',
    method: 'get'
  })
}

export function detail(data) {
  return request({
    url: '/center-service/center/material/detail',
    method: 'get',
    params: data
  })
}
export function edit(data) {
  return request({
    url: '/center-service/center/material/edit',
    method: 'post',
    data
  })
}

export function listAvailable(data) {
  return request({
    url: '/center-service/center/material/listAvailable',
    method: 'get',
  })
}
