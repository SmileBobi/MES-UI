import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/sizeControlRule/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/sizeControlRule/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/sizeControlRule/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/sizeControlRule/delete',
    method: 'post',
    params: data
  })
}
export function queryAllProcedure(data) {
  return request({
    url: '/center-service/center/sizeControlRule/queryAllProcedure',
    method: 'post',
    params: data
  })
}
export function listByMaterialCodeAndProduceCode(data) {
  return request({
    url: '/center-service/center/sizeControlRule/listByMaterialCodeAndProduceCode',
    method: 'post',
    params: data
  })
}
export function getSizeOne(data) {
  return request({
    url: '/center-service/center/sizeControlRule/getOne',
    method: 'post',
    params: data
  })
}
