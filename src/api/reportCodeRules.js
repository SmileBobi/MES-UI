import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/verifyRule/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/verifyRule/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/verifyRule/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/verifyRule/delete',
    method: 'post',
    params: data
  })
}
export function allVerifyRule() {
  return request({
    url: '/center-service/center/verifyRule/list',
    method: 'get',
  })
}

