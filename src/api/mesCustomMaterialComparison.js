import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/customMaterialComparison/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/customMaterialComparison/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/customMaterialComparison/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/customMaterialComparison/delete',
    method: 'post',
    params: data
  })
}
export function getDetailByFactoryMaterialNumber(param) {
  return request({
    url: '/center-service/center/customMaterialComparison/getDetailByFactoryMaterialNumber',
    method: 'post',
    params: param
  })
}
export function getDetail(param) {
  return request({
    url: '/center-service/center/customMaterialComparison/getDetail',
    method: 'post',
    params: param
  })
}
export function getBySerialNumber(params) {
  return request({
    url: '/center-service/center/customMaterialComparison/getBySerialNumber',
    method: 'post',
    params
  })
}

export function getPackageNumberDetails(params) {
  return request({
    url: '/center-service/center/customMaterialComparison/getPackageNumberDetails',
    method: 'post',
    params
  })
}

export function getPackageNumberDetail(params) {
  return request({
    url: '/center-service/center/customMaterialComparison/getPackageNumberDetail',
    method: 'post',
    data: params
  })
}
