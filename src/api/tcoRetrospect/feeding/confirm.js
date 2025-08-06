import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/feedingConfirm/pageQuery',
    method: 'post',
    data
  })
}
export function del(data) {
  return request({
    url: '/center-service/feedingConfirm/delete',
    method: 'post',
    params: data
  })
}
export function confirm(data) {
  return request({
    url: '/center-service/feedingConfirm/confirm',
    method: 'post',
    params: data
  })
}
