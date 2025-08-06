import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center/customLabel/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center/customLabel/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center/customLabel/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center/customLabel/delete',
    method: 'post',
    params: data
  })
}

export function detail(params) {
  return request({
    url: '/center/customLabel/detail',
    method: 'post',
    params
  })
}

export function batchNextSeq(params) {
  return request({
    url: '/center/customLabel/batchNextSeq',
    method: 'post',
    params
  })
}
