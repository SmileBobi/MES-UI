import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/materialGauge/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/materialGauge/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/materialGauge/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/materialGauge/delete',
    method: 'post',
    params: data
  })
}
export function getListByMaterialCode(data) {
  return request({
    url: '/center-service/center/materialGauge/getListByMaterialCode',
    method: 'post',
    params: data
  })
}
