import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/workProcedure/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/workProcedure/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/workProcedure/edit',
    method: 'post',
    data
  })
}

export function handle(data) {
  return request({
    url: '/center-service/center/workProcedure/handle',
    method: 'post',
    data
  })
}

export function queryAll() {
  return request({
    url: '/center-service/center/workProcedure/queryAll',
    method: 'get',
  })
}
