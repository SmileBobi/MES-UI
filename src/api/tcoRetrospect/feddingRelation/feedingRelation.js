import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/feedingRelation/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/feedingRelation/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/feedingRelation/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/feedingRelation/delete',
    method: 'post',
    params: data
  })
}

export function getRelationByCode(data) {
  return request({
    url: '/center-service/feedingRelation/relationDetail',
    method: 'get',
    params: data
  })
}
