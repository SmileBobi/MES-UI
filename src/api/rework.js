import request from '@/utils/request'

export function repaint(data) {
  return request({
    url: '/center-service/center/weldRework/add',
    method: 'post',
    data
  })
}
export function pageQuery(data) {
  return request({
    url: '/center-service/center/weldRework/pageQuery',
    method: 'post',
    data
  })
}
export function getOneByMaterialCode(data) {
  return request({
    url: '/center-service/materialBatch/getOneByMaterialCode',
    method: 'post',
    params: data
  })
}
