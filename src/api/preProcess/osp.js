import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/osp/pageQuery',
    method: 'post',
    data
  })
}
export function report(data) {
  return request({
    url: '/center-service/center/osp/report',
    method: 'post',
    data
  })
}
export function checkHotPressing(data) {
  return request({
    url: '/center-service/center/osp/checkHotPressing',
    method: 'post',
    data
  })
}
