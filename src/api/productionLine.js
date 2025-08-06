import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/productionLine/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/productionLine/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/productionLine/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/productionLine/delete',
    method: 'post',
    params: data
  })
}

export function allProductionLine() {
  return request({
    url: '/center-service/productionLine/allProductionLine',
    method: 'get'
  })
}

export function batchHandle(data) {
  return request({
    url: '/center-service/productionLine/batchHandle',
    method: 'post',
    data
  })
}

export function listAvailableByMachineType(params) {
  return request({
    url: '/center-service/productionLine/listAvailableByMachineType',
    method: 'post',
    params
  })
}
