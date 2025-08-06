import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/kanban/production/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/kanban/production/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/kanban/production/edit',
    method: 'post',
    data
  })
}

export function detail(params) {
  return request({
    url: '/center-service/kanban/production/detail',
    method: 'post',
    params: params
  })
}

export function productOutDetail(params) {
  return request({
    url: '/center-service/center/report/outputDetail',
    method: 'post',
    data: params
  })
}

export function procedureYieldQuery(params) {
  return request({
    url: '/center-service/center/report/ProcedureYieldQuery',
    method: 'post',
    data: params
  })
}
export function produceNgYieldQuery(params) {
  return request({
    url: '/center-service/center/report/produceNgYield',
    method: 'post',
    data: params
  })
}

export function productionErrorCensus(params) {
  return request({
    url: '/center-service/center/report/productionErrorCensus',
    method: 'post',
    data: params
  })
}
