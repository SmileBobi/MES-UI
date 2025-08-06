import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/log-service/center/crackReport/pageQuery',
    method: 'post',
    data
  })
}
export function listPointByMaterialProductionCode(data) {
  return request({
    url: '/log-service/materialPoint/listPointByMaterialProductionCode',
    method: 'post',
    params: data
  })
}
export function listPointByMaterialProductionCodes(data) {
  return request({
    url: '/log-service/solderPadMaterialPoint/listPointByMaterialProductionCode',
    method: 'post',
    params: data
  })
}
