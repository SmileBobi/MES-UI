import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/equipment/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/equipment/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/equipment/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/equipment/delete',
    method: 'post',
    params: data
  })
}

export function batchHandle(data) {
  return request({
    url: '/center-service/equipment/batchHandle',
    method: 'post',
    data
  })
}

export function getMayBindEquipment() {
  return request({
    url: '/center-service/equipment/getMayBindEquipment',
    method: 'get'
  })
}

export function queryAllEqu() {
  return request({
    url: '/center-service/equipment/queryAll',
    method: 'get'
  })
}

export function queryExcellentRate(data) {
  return request({
    url: '/center-service/equipment/excellentRate',
    method: 'post',
    data
  })
}

export function listAvailable() {
  return request({
    url: '/center-service/equipment/listAvailable',
    method: 'get'
  })
}

export function listAvailableByMachineType(machineTypeId) {
  let params = {
    machineTypeId: machineTypeId
  }
  return request({
    url: '/center-service/equipment/listAvailableByMachineType',
    method: 'post',
    params: params
  })
}

export function getEquipmentOutputDetails(data) {
  return request({
    url: '/center-service/equipment/outputDetails',
    method: 'post',
    data
  })
}

export function getEquipmentNgTrend(data) {
  return request({
    url: '/center-service/equipment/ngTrend',
    method: 'post',
    data
  })
}

export function listCCDAvailable() {
  return request({
    url: '/center-service/equipment/listCCDAvailable',
    method: 'get'
  })
}

export function listLaserWeldAvailable() {
  return request({
    url: '/center-service/equipment/listLaserWeldAvailable',
    method: 'get'
  })
}
export function getOutInfoByMachineId(data) {
  return request({
    url: '/center-service/equipment/getOutInfoByMachineId',
    method: 'post',
    params: data
  })
}
