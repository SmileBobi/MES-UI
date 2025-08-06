import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/C0002Label/pageQuery',
    method: 'post',
    data
  })
}

export function printInnerBox(data) {
  return request({
    url: '/center-service/center/C0002Label/printInnerBox',
    method: 'post',
    data
  })
}

export function printOuterBox(data) {
  return request({
    url: '/center-service/center/C0002Label/printOuterBox',
    method: 'post',
    data
  })
}

export function rePrint(data) {
  return request({
    url: '/center-service/center/C0002Label/rePrint',
    method: 'post',
    data
  })
}
