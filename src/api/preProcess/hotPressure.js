import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/hotPressing/pageQuery',
    method: 'post',
    data
  })
}
export function report(data) {
  return request({
    url: '/center-service/center/hotPressing/report',
    method: 'post',
    data
  })
}
export function checkFilmApplication(data) {
  return request({
    url: '/center-service/center/hotPressing/checkFilmApplication',
    method: 'post',
    data
  })
}
