import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/materialBill/pageQuery',
    method: 'post',
    data
  })
}

export function handle(data) {
  return request({
    url: '/center-service/materialBill/handle',
    method: 'post',
    data
  })
}
export function add(data) {
  return request({
    url: '/center-service/materialBill/add',
    method: 'post',
    data
  })
}
export function edit(data) {
  return request({
    url: '/center-service/materialBill/edit',
    method: 'post',
    data
  })
}
