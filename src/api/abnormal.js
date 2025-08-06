import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/equipmentWarning/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/equipmentWarning/add',
    method: 'post',
    data
  })
}


