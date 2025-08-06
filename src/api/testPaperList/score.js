import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/examUserScore/pageQuery',
    method: 'post',
    data
  })
}
export function viewPaper(data) {
  return request({
    url: '/center-service/center/examUserScore/viewPaper',
    method: 'post',
    params: data
  })
}
