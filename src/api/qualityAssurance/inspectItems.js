import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/inspectItem/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/inspectItem/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/inspectItem/edit',
    method: 'post',
    data
  })
}
export function del(data) {
  return request({
    url: '/center-service/center/inspectItem/delete',
    method: 'post',
    params: data
  })
}
export function allInspectItem() {
  return request({
    url: '/center-service/center/inspectItem/getAllInspectItem',
    method: 'get',
  })
}
