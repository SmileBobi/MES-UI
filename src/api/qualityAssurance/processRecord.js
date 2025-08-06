import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/processConditionControlRecords/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/processConditionControlRecords/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/processConditionControlRecords/edit',
    method: 'post',
    data
  })
}

export function queryAllCheckData(data) {
  return request({
    url: '/center-service/center/processConditionControl/queryAllCheckData',
    method: 'post',
    data
  })
}
