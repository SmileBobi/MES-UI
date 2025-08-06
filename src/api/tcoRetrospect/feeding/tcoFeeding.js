import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/tcoFedding/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/tcoFedding/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/tcoFedding/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/tcoFedding/delete',
    method: 'post',
    params: data
  })
}

export function getMaterialByCode(data) {
  return request({
    url: '/center-service/center/material/detail',
    method: 'get',
    params: data
  })
}

export function confirm(data) {
  return request({
    url: '/center-service/tcoFedding/confirm',
    method: 'post',
    params: data
  })
}

export function getClasses(data) {
  return request({
    url: '/center-service/tcoFedding/getClasses',
    method: 'get',
    params: data
  })
}
