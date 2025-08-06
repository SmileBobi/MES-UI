import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/productionOrderDetail/pageQuery',
    method: 'post',
    data
  })
}

export function getPassingNumber(data) {
  return request({
    url: '/center-service/productionOrderDetail/getPassingNumber',
    method: 'post',
    params: data
  })
}

export function getPassingNumById(data) {
  return request({
    url: '/center-service/productionOrderDetail/getPassingNumById',
    method: 'post',
    params: data
  })
}
