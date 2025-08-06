import request from '@/utils/request'

export function materialRetrospect(params) {
  return request({
    url: '/center-service/factoryCustomLabelCompare/materialRetrospect',
    method: 'post',
    params
  })
}
