import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/filmApplication/pageQuery',
    method: 'post',
    data
  })
}
export function labelPrint(data) {
  return request({
    url: '/center-service/center/filmApplication/labelPrint',
    method: 'post',
    data
  })
}
export function del(data) {
  return request({
    url: '/center-service/center/filmApplication/delete',
    method: 'post',
    params: data
  })
}
export function checkPiPositive(data) {
  return request({
    url: '/center-service/center/filmApplication/checkPiPositive',
    method: 'post',
    data
  })
}
export function checkCu(data) {
  return request({
    url: '/center-service/center/filmApplication/checkCu',
    method: 'post',
    data
  })
}
