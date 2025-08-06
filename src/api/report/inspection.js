import request from '@/utils/request'

export function initInspectionReport(data) {
  return request({
    url: '/center-service/center/report/initInspectionReport',
    method: 'post',
    data
  })
}
export function inspectionReport(data) {
  return request({
    url: '/center-service/center/report/inspectionReport',
    method: 'post',
    data
  })
}
