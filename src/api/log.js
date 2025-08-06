import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/log-service/center/log/pageQuery',
    method: 'post',
    data
  })
}
