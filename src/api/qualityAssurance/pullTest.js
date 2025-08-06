import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/PullTestData/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/PullTestData/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/PullTestData/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/PullTestData/delete',
    method: 'post',
    params: data
  })
}
