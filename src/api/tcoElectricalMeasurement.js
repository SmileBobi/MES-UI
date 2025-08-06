import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/tcoResistance/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/tcoResistance/add',
    method: 'post',
    data
  })
}
export function edit(data) {
  return request({
    url: '/center-service/center/tcoResistance/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/tcoResistance/delete',
    method: 'post',
    params: data
  })
}

export function batchHandle(data) {
  return request({
    url: '/center-service/center/tcoResistance/batchHandle',
    method: 'post',
    data
  })
}
