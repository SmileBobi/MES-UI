import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/processRoute/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/processRoute/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/processRoute/edit',
    method: 'post',
    data
  })
}

export function handle(data) {
  return request({
    url: '/center-service/center/processRoute/handle',
    method: 'post',
    data
  })
}
