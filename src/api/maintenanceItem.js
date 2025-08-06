import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/gaugeMaintenanceItems/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/gaugeMaintenanceItems/add',
    method: 'post',
    data
  })
}


export function del(data) {
  return request({
    url: '/center-service/center/gaugeMaintenanceItems/delete',
    method: 'post',
    params: data
  })
}


