import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/firstSampleReport/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/firstSampleReport/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/firstSampleReport/edit',
    method: 'post',
    data
  })
}


