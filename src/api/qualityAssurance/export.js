import request from '@/utils/request'

export function sizeExport(data) {
  return request({
    url: '/center-service/center/quality/size',
    method: 'post',
    data
  })
}
export function pullExport(data) {
  return request({
    url: '/center-service/center/quality/pull',
    method: 'post',
    data
  })
}
export function tensionExport(data) {
  return request({
    url: '/center-service/center/quality/tension',
    method: 'post',
    data
  })
}
export function sizePreview(data) {
  return request({
    url: '/center-service/center/sizeTestData/sizePreview',
    method: 'post',
    data
  })
}
export function pullPreview(data) {
  return request({
    url: '/center-service/center/PullTestData/pullPreview',
    method: 'post',
    data
  })
}
export function torsionPreview(data) {
  return request({
    url: '/center-service/center/torsionTestData/torsionPreview',
    method: 'post',
    data
  })
}
