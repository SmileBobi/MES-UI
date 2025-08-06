import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/log-service/center/pressFit/pageQuery',
    method: 'post',
    data
  })
}
export function pressFitReport(data) {
  return request({
    url: '/center-service/center/pressFit/pressFitReport',
    method: 'post',
    data
  })
}
