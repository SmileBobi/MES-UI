import request from '@/utils/request'

export function count(data) {
  return request({
    url: '/center-service/productionRecords/count',
    method: 'post',
    data
  })
}
