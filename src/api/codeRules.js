import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/serialNumberRule/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/serialNumberRule/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/serialNumberRule/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/serialNumberRule/delete',
    method: 'post',
    params: data
  })
}
export function getByMaterialCode(data) {
  return request({
    url: '/center-service/serialNumberRule/getByMaterialCode',
    method: 'post',
    params: data
  })
}

