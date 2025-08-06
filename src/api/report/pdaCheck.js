import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/log-service/center/solderPadInspection/pageQuery',
    method: 'post',
    data
  })
}
export function solderPadInspectionReport(data) {
  return request({
    url: '/center-service/center/solderPadInspection/solderPadInspectionReport',
    method: 'post',
    data
  })
}
