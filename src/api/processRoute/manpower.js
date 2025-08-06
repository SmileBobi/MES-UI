import request from '@/utils/request'

export function add(data) {
  return request({
    url: '/center-service/manHourCalculation/add',
    method: 'post',
    data
  })
}
export function pageQuery(data) {
  return request({
    url: '/center-service/manHourCalculation/list',
    method: 'post',
    data
  })
}
