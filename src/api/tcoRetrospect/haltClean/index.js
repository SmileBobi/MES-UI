import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/shutdownCleanMaterial/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/shutdownCleanMaterial/add',
    method: 'post',
    data
  })
}
export function getLastFeeding(data) {
  return request({
    url: '/center-service/shutdownCleanMaterial/getLastFeeding',
    method: 'post',
    params: data
  })
}
