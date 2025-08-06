import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/alarm/query',
    method: 'post',
    data
  })
}
