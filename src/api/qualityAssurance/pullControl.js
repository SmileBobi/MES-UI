import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/pullControlRule/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/pullControlRule/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/pullControlRule/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/pullControlRule/delete',
    method: 'post',
    params: data
  })
}
export function queryAllProcedure(data) {
  return request({
    url: '/center-service/center/sizeControlRule/queryAllProcedure',
    method: 'post',
    params:data
  })
}
export function listByMaterialCodeAndProduceCode(data) {
  return request({
    url: '/center-service/center/pullControlRule/listByMaterialCodeAndProduceCode',
    method: 'post',
    params:data
  })
}
export function getPullOne(data) {
  return request({
    url: '/center-service/center/pullControlRule/getOne',
    method: 'post',
    params:data
  })
}
