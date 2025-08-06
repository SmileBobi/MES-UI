import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/gaugeSheet/pageQuery',
    method: 'post',
    data
  })
}
export function del(data) {
  return request({
    url: '/center-service/center/gaugeSheet/delete',
    method: 'post',
    params: data
  })
}
