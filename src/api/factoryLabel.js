import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/factoryLabel/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/factoryLabel/add',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/factoryLabel/delete',
    method: 'post',
    params: data
  })
}
