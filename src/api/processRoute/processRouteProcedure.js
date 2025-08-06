import request from '@/utils/request'

export function workProcedureQueryAll(data) {
  return request({
    url: '/center-service/center/prWorkProcedure/queryAll',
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

export function factoryQueryAll() {
  return request({
    url: '/center-service/center/processRoute/factoryQueryAll',
    method: 'get'
  })
}
