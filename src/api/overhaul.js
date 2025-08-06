import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/maintenancePersonnel/query',
    method: 'post',
    data
  })
}
export function add(data) {
  return request({
    url: '/center-service/maintenancePersonnel/add',
    method: 'post',
    data
  })
}
export function edit(data) {
  return request({
    url: '/center-service/maintenancePersonnel/edit',
    method: 'post',
    data
  })
}
export function del(data) {
  return request({
    url: '/center-service/maintenancePersonnel/del',
    method: 'post',
    params: data
  })
}
