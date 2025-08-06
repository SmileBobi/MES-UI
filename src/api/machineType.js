import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/machineType/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/machineType/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/machineType/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/machineType/delete',
    method: 'post',
    params: data
  })
}
export function allMachineType() {
  return request({
    url: '/center-service/machineType/allMachineType',
    method: 'get'
  })
}
export function batchHandle(data) {
  return request({
    url: '/center-service/machineType/batchHandle',
    method: 'post',
    data
  })
}
export function listAvailable() {
  return request({
    url: '/center-service/machineType/listAvailable',
    method: 'get'
  })
}
