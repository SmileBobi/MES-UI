import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/nonScanReport/query',
    method: 'post',
    data
  })
}
export function getNonScanWorkProcedure(data) {
  return request({
    url: '/center-service/nonScanReport/getNonScanWorkProcedure',
    method: 'post',
    params: data
  })
}
export function getSwitchToNum(data) {
  return request({
    url: '/center-service/nonScanReport/getSwitchToNum',
    method: 'post',
    params: data
  })
}
export function getCurrentPassNum(data) {
  return request({
    url: '/center-service/nonScanReport/getCurrentPassNum',
    method: 'post',
    params: data
  })
}
export function report(data) {
  return request({
    url: '/center-service/nonScanReport/report',
    method: 'post',
    data
  })
}
