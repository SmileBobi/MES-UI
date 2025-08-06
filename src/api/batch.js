import request from '@/utils/request'

export function excelCode(data) {
  return request({
    url: '/fm-service/excel/code',
    method: 'post',
    data
  })
}
export function excelDate(data) {
  return request({
    url: '/fm-service/excel/date',
    method: 'post',
    params:data
  })
}
