import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/andon/query',
    method: 'post',
    data
  })
}
export function getDetail(data) {
  return request({
    url: '/center-service/andon/queryById',
    method: 'post',
    data
  })
}

