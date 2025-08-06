import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/workProcedureWarningEmail/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/workProcedureWarningEmail/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/workProcedureWarningEmail/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/workProcedureWarningEmail/delete',
    method: 'post',
    params: data
  })
}
