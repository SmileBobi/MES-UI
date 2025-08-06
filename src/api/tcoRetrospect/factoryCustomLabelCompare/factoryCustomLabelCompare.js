import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/factoryCustomLabelCompare/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/factoryCustomLabelCompare/add',
    method: 'post',
    data
  })
}
export function addBefore(data) {
  return request({
    url: '/center-service/factoryCustomLabelCompare/getEntityByBatchCode',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/factoryCustomLabelCompare/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/factoryCustomLabelCompare/delete',
    method: 'post',
    params: data
  })
}
