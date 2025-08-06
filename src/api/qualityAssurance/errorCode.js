import request from '@/utils/request'

export function errorList(data) {
  return request({
    url: '/center-service/production/error/list',
    method: 'get',
    params: data
  })
}
export function setUpErrorCode(data) {
  return request({
    url: '/center-service/center/report/setUpErrorCode',
    method: 'post',
    data
  })
}
