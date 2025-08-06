import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/cu/pageQuery',
    method: 'post',
    data
  })
}

export function updateCrossOrder(data) {
  return request({
    url: '/center-service/center/cu/updateCrossOrder',
    method: 'post',
    data
  })
}
export function getTurnoverLabelCount(data) {
  return request({
    url: '/center-service/center/cu/getTurnoverLabelCount',
    method: 'post',
    data
  })
}
export function getByMaterialCodeAndRawMaterialCode(data) {
  return request({
    url: '/center-service/materialBill/getByMaterialCodeAndRawMaterialCode',
    method: 'post',
    data
  })
}
export function getAllOrderId(data) {
  return request({
    url: '/center-service/productOrder/getAllOrderId',
    method: 'get',
    params: data
  })
}
export function labelPrint(data) {
  return request({
    url: '/center-service/center/cu/labelPrint',
    method: 'post',
    data
  })
}
export function getTurnoverLabel(data) {
  return request({
    url: '/center-service/center/cu/getTurnoverLabel',
    method: 'post',
    data
  })
}
export function getTurnoverLabelLimit(data) {
  return request({
    url: '/center-service/center/cu/getTurnoverLabelLimit',
    method: 'post',
    data
  })
}
