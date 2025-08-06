import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center/customMaterialComparison/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center/customMaterialComparison/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center/customMaterialComparison/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center/customMaterialComparison/delete',
    method: 'post',
    params: data
  })
}

export function getDetail(param) {
  return request({
    url: '/center/customMaterialComparison/getDetail',
    method: 'post',
    params: param
  })
}

export function getBySerialNumber(params) {
  return request({
    url: '/center/customMaterialComparison/getBySerialNumber',
    method: 'post',
    params
  })
}
