import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/log-service/center/report/appearanceReportPageQuery',
    method: 'post',
    data
  })
}
export function initAppearanceReport(data) {
  return request({
    url: '/center-service/center/report/initAppearanceReport',
    method: 'post',
    data
  })
}
export function appearanceReport(data) {
  return request({
    url: '/center-service/center/report/appearanceReport',
    method: 'post',
    data
  })
}
