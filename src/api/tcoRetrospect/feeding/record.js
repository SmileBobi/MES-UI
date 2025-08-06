import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/feedingPrintRecord/pageQuery',
    method: 'post',
    data
  })
}
export function rePrint(data) {
  return request({
    url: '/center-service/feedingPrintRecord/rePrint',
    method: 'post',
    params: data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/feedingPrintRecord/edit',
    method: 'post',
    data
  })
}
