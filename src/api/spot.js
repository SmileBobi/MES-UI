import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/gaugeSpotCheckItems/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/gaugeSpotCheckItems/add',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/gaugeSpotCheckItems/delete',
    method: 'post',
    params:data
  })
}
export function allSpot(data) {
  return request({
    url: '/center-service/center/gaugeSpotCheckItems/listAll',
    method: 'get',
    params:data
  })
}

