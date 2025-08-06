import request from '@/utils/request'

export function packageReport(data) {
  return request({
    url: '/center-service/center/report/packageReport',
    method: 'post',
    data
  })
}

export function packageReportPageQuery(data) {
  return request({
    url: '/center-service/center/report/packagePageQuery',
    method: 'post',
    data
  })
}

export function getFirstProductionByPackageCode(data) {
  return request({
    url: '/center-service/center/report/getFirstProductionByPackageCode',
    method: 'post',
    params: data
  })
}

export function weldReportPageQuery(data) {
  return request({
    url: '/center-service/center/report/weldPageQuery',
    method: 'post',
    data
  })
}

export function cancelReport(params) {
  return request({
    url: '/center-service/center/report/cancelReport',
    method: 'post',
    params
  })
}

export function weldReport(data) {
  return request({
    url: '/center-service/center/report/weldReport',
    method: 'post',
    data
  })
}

export function pageQuery(data) {
  return request({
    url: '/center-service/center/report/pageQuery',
    method: 'post',
    data
  })
}

export function retrospect(params) {
  return request({
    url: '/center-service/center/report/reportRetrospect',
    method: 'post',
    params
  })
}

export function reportLockedFun(data) {
  return request({
    url: '/center-service/center/report/reportLocked',
    method: 'post',
    data
  })
}

export function packageOrderLatestStat(params) {
  return request({
    url: '/center-service/center/report/packageOrderLatestStat',
    method: 'post',
    params
  })
}

export function undonePackageCode() {
  return request({
    url: '/center-service/center/packageRecords/undonePackageCode',
    method: 'get'
  })
}

export function getUndonePackageCodeByMaterialCode(params) {
  return request({
    url: '/center-service/center/packageRecords/getUndonePackageCodeByMaterialCode',
    method: 'post',
    params
  })
}

export function initLaserReport(data) {
  return request({
    url: '/center-service/center/report/initLaserReport',
    method: 'post',
    data
  })
}

export function laserReport(data) {
  return request({
    url: '/center-service/center/report/laserReport',
    method: 'post',
    data
  })
}

export function laserReportPageQuery(data) {
  return request({
    url: '/center-service/center/report/laserReportPageQuery',
    method: 'post',
    data
  })
}
export function getGaugeUsed(data) {
  return request({
    url: '/center-service/center/gauge/getGaugeUsed',
    method: 'post',
    params: data
  })
}
export function switchTcoLot(data) {
  return request({
    url: '/center-service/materialBatch/switchTcoLot',
    method: 'post',
    data
  })
}

