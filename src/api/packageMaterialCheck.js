import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/packageMaterialCheck/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/packageMaterialCheck/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/packageMaterialCheck/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/packageMaterialCheck/delete',
    method: 'post',
    params: data
  })
}

export function getOrderDetail(data) {
  return request({
    url: '/center-service/center/packageMaterialCheck/getOrderDetail',
    method: 'post',
    params: data
  })
}

export function getCustomDetail(data) {
  return request({
    url: '/center-service/center/packageMaterialCheck/getCustomDetail',
    method: 'post',
    params: data
  })
}
