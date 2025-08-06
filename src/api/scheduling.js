import request from '@/utils/request'

export function initShifts(data) {
  return request({
    url: '/center-service/center/shifts/initShifts',
    method: 'post',
    params: data
  })
}
export function editProduct(data) {
  return request({
    url: '/center-service/center/shifts/editProduct',
    method: 'post',
    data
  })
}
export function editMarking(data) {
  return request({
    url: '/center-service/center/shifts/editMarking',
    method: 'post',
    data
  })
}

export function getMaterialCodes(data) {
  return request({
    url: '/center-service/center/shifts/getMaterialCodes',
    method: 'post',
    data
  })
}
