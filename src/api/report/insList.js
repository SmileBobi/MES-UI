import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/log-service/center/EsReport/pageQuery',
    method: 'post',
    data
  })
}
