import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/preProcessTraceability/preProcessTraceability',
    method: 'post',
    params: data
  })
}
