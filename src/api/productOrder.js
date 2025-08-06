import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/productOrder/pageQuery',
    method: 'post',
    data
  })
}

export function batchHandle(data) {
  return request({
    url: '/center-service/productOrder/batchHandle',
    method: 'post',
    data
  })
}

export function plan(orderId) {
  return request({
    url: '/center-service/productOrder/plan/' + orderId,
    method: 'get'
  })
}

export function allOrderId() {
  return request({
    url: '/center-service/productOrder/allOrderId',
    method: 'get'
  })
}

export function getOrderByOrderId(data) {
  return request({
    url: '/center-service/productOrder/orderDetail',
    method: 'get',
    params: data
  })
}
