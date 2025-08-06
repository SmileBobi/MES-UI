import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/packageTransfer/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/packageTransfer/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/packageTransfer/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/packageTransfer/delete',
    method: 'post',
    params: data
  })
}

export function allPackageCode() {
  return request({
    url: '/center-service/center/packageRecords/allPackageCode',
    method: 'get'
  })
}
export function getRecordsByPackageCode(data) {
  return request({
    url: '/center-service/center/packageRecords/getRecordsByPackageCode',
    method: 'post',
    params: data
  })
}

export function productionCodeQueryReport(data) {
  return request({
    url: '/center-service/center/packageTransfer/productionCodeQueryReport',
    method: 'post',
    params: data
  })
}

export function batchHandle(data) {
  return request({
    url: '/center-service/center/packageTransfer/batchHandle',
    method: 'post',
    data
  })
}
