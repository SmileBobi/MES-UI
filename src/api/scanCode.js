import request from '@/utils/request'

export function repaint(data) {
  return request({
    url: '/center-service/center/scanCodeReport/add',
    method: 'post',
    data
  })
}
export function pageQuery(data) {
  return request({
    url: '/center-service/center/scanCodeReport/pageQuery',
    method: 'post',
    data
  })
}
export function count(data) {
  return request({
    url: '/center-service/center/scanCodeReport/count',
    method: 'post',
    data
  })
}
