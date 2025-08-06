import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/sizeTestData/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/sizeTestData/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/sizeTestData/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/sizeTestData/delete',
    method: 'post',
    params: data
  })
}
