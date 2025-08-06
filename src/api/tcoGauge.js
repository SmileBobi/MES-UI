import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/tcoGauge/pageQuery',
    method: 'post',
    data
  })
}

export function recordPageQuery(data) {
  return request({
    url: '/center-service/center/tcoGaugeUpkeep/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/tcoGauge/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/tcoGauge/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/tcoGauge/delete',
    method: 'post',
    params: data
  })
}

export function batchHandle(data) {
  return request({
    url: '/center-service/center/tcoGauge/batchHandle',
    method: 'post',
    data
  })
}

export function addGaugeUpkeep(data) {
  return request({
    url: '/center-service/center/tcoGauge/addGaugeUpkeep',
    method: 'post',
    params: data
  })
}

export function endGaugeUpkeep(data) {
  return request({
    url: '/center-service/center/tcoGauge/endGaugeUpkeep',
    method: 'post',
    params: data
  })
}


export function listAvailableGauge(data) {
  return request({
    url: '/center-service/center/tcoGauge/listAvailableGauge',
    method: 'get',
    params: data
  })
}
