import request from '@/utils/request'

export function getManHourByMaterialCode(data) {
  return request({
    url: '/center-service/center/manHour/getManHourByMaterialCode',
    method: 'get',
    params: data
  })
}
export function add(data) {
  return request({
    url: '/center-service/center/manHour/add',
    method: 'post',
    data
  })
}
export function audit(data) {
  return request({
    url: '/center-service/center/manHour/audit',
    method: 'post',
    data
  })
}
