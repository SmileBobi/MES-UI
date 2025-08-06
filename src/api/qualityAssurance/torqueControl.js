import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/torsionControlRule/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/torsionControlRule/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/torsionControlRule/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/torsionControlRule/delete',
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
    url: '/center-service/center/torsionControlRule/listByMaterialCodeAndProduceCode',
    method: 'post',
    params: data
  })
}
export function getTorsionOne(data) {
  return request({
    url: '/center-service/center/torsionControlRule/getOne',
    method: 'post',
    params: data
  })
}
