import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/serialNumberMarking/pageQuery',
    method: 'post',
    data
  })
}
export function expireRespray(data) {
  return request({
    url: '/center-service/center/serialNumberMarking/expireRespray',
    method: 'post',
    data
  })
}
