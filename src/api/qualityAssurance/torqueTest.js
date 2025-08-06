import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/torsionTestData/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/torsionTestData/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/torsionTestData/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/torsionTestData/delete',
    method: 'post',
    params: data
  })
}
