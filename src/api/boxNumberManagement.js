import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/boxNumberManagement/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/boxNumberManagement/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/boxNumberManagement/edit',
    method: 'post',
    data
  })
}

export function generatorPackageRecords(data) {
  return request({
    url: '/center-service/center/report/generatorPackageRecords',
    method: 'post',
    data
  })
}
export function getWorkProcedure(data) {
  return request({
    url: '/center-service/center/boxNumberManagement/getWorkProcedure',
    method: 'post',
    params: data
  })
}
export function unbind(data) {
  return request({
    url: '/center-service/center/boxNumberManagement/unbind',
    method: 'post',
    data
  })
}
export function unLock(data) {
  return request({
    url: '/center-service/center/boxNumberManagement/unLock',
    method: 'post',
    params:data
  })
}
