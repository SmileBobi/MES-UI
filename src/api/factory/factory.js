import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/factory/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/factory/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/factory/edit',
    method: 'post',
    data
  })
}

export function handle(data) {
  return request({
    url: '/center-service/center/factory/handle',
    method: 'post',
    data
  })
}

export function factoryQueryAll() {
  return request({
    url: '/center-service/center/factory/factoryQueryAll',
    method: 'get'
  })
}
