import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/C0001Label/pageQuery',
    method: 'post',
    data
  })
}

export function print(data) {
  return request({
    url: '/center-service/center/C0001Label/print',
    method: 'post',
    data
  })
}

export function rePrint(data) {
  return request({
    url: '/center-service/center/C0001Label/rePrint',
    method: 'post',
    data
  })
}
