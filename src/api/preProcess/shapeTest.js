import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/appearanceCheck/pageQuery',
    method: 'post',
    data
  })
}
export function report(data) {
  return request({
    url: '/center-service/center/appearanceCheck/add',
    method: 'post',
    data
  })
}
export function check(data) {
  return request({
    url: '/center-service/center/appearanceCheck/check',
    method: 'post',
    data
  })
}
