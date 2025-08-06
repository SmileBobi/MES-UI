import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/pi/pageQuery',
    method: 'post',
    data
  })
}


export function updateCrossOrder(data) {
  return request({
    url: '/center-service/center/pi/updateCrossOrder',
    method: 'post',
    data
  })
}
export function getTurnoverLabelCount(data) {
  return request({
    url: '/center-service/center/pi/getTurnoverLabelCount',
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
    url: '/center-service/center/pi/labelPrint',
    method: 'post',
    data
  })
}
export function getTurnoverLabel(data) {
  return request({
    url: '/center-service/center/pi/getTurnoverLabel',
    method: 'post',
    data
  })
}
export function getTurnoverLabelLimit(data) {
  return request({
    url: '/center-service/center/pi/getTurnoverLabelLimit',
    method: 'post',
    data
  })
}
