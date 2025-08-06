import request from '@/utils/request'

export function add(data) {
  return request({
    url: '/center-service/center/workProcedureWarningConfig/add',
    method: 'post',
    data
  })
}
export function latestWarning() {
  return request({
    url: '/center-service/center/workProcedureWarningConfig/latestWarning',
    method: 'get',
  })
}
