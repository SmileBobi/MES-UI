import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/materialBatch/pageQuery',
    method: 'post',
    data
  })
}
export function add(data) {
  return request({
    url: '/center-service/materialBatch/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/materialBatch/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/materialBatch/delete',
    method: 'post',
    params: data
  })
}

export function getMaterialBatch(data) {
  return request({
    url: '/center-service/materialBatch/getByMaterialCode',
    method: 'post',
    data
  })
}
