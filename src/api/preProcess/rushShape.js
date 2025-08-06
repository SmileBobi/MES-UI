import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/punchShape/pageQuery',
    method: 'post',
    data
  })
}
export function report(data) {
  return request({
    url: '/center-service/center/punchShape/report',
    method: 'post',
    data
  })
}
export function checkOsp(data) {
  return request({
    url: '/center-service/center/punchShape/checkOsp',
    method: 'post',
    data
  })
}
