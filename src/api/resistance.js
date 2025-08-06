import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/resistanceReport/pageQuery',
    method: 'post',
    data
  })
}
