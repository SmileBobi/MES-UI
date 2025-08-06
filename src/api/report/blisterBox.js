import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/log-service/center/blisterBox/pageQuery',
    method: 'post',
    data
  })
}
