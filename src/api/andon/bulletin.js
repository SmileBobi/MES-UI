import request from '@/utils/request'

export function getAll(data) {
  return request({
    url: '/center-service/andon/getCountOfAllToday',
    method: 'post',
    data
  })
}
export function getRemoved(data) {
  return request({
    url: '/center-service/andon/getCountOfRemovedToday',
    method: 'post',
    data
  })
}
export function getUnRemoved(data) {
  return request({
    url: '/center-service/andon/getCountOfUnRemovedToday',
    method: 'post',
    data
  })
}


