import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/processConditionControl/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/processConditionControl/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/processConditionControl/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/processConditionControl/delete',
    method: 'post',
    params: data
  })
}
