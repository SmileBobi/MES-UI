import request from '@/utils/request'

export function equipmentYieldPageQuery(data) {
  return request({
    url: '/center-service/warning/equipmentYieldPageQuery',
    method: 'post',
    data
  })
}

export function todayEquipmentYieldCount(data) {
  return request({
    url: '/center-service/warning/getTodayEquipmentYieldWarningTotal',
    method: 'post',
    data: data
  })
}

export function list(data) {
  return request({
    url: '/center-service/warning/list',
    method: 'post',
    data: data
  })
}

export function gaugeYieldPageQuery(data) {
  return request({
    url: '/center-service/warning/gaugeYieldPageQuery',
    method: 'post',
    data
  })
}

export function todayGaugeYieldCount(data) {
  return request({
    url: '/center-service/warning/getTodayGaugeYieldWarningTotal',
    method: 'post',
    data: data
  })
}

export function todayLaserYieldCount(data) {
  return request({
    url: '/center-service/warning/getTodayLaserYieldWarningTotal',
    method: 'post',
    data: data
  })
}
export function gaugeUpkeepWarningPageQuery(data) {
  return request({
    url: '/center-service/warning/gaugeUpkeepWarningPageQuery',
    method: 'post',
    data: data
  })
}
export function gaugeMaintenanceWarningPageQuery(data) {
  return request({
    url: '/center-service/warning/gaugeMaintenanceWarningPageQuery',
    method: 'post',
    data: data
  })
}
export function getGaugeUpkeepWarningTotal(data) {
  return request({
    url: '/center-service/warning/getGaugeUpkeepWarningTotal',
    method: 'post',
    data: data
  })
}
export function getGaugeMaintenanceWarningTotal(data) {
  return request({
    url: '/center-service/warning/getGaugeMaintenanceWarningTotal',
    method: 'post',
    data: data
  })
}

export function queryStatisticsls() {
  return request({
    url: '/center-service/center/workProcedureWarningStatistics/queryStatistics',
    method: 'post',
  })
}
export function queryStatisticsPicture(data) {
  return request({
    url: '/center-service/center/workProcedureWarningStatistics/queryStatisticsPicture',
    method: 'post',
    params: data
  })
}
export function editTimeSwitch(data) {
  return request({
    url: '/center-service/center/report/editTimeSwitch',
    method: 'post',
    params: data
  })
}
export function getTimeSwitch() {
  return request({
    url: '/center-service/center/report/getTimeSwitch',
    method: 'get',
  })
}
export function getOneByCategory() {
  return request({
    url: '/center-service/center/customSwitch/getOneByCategory',
    method: 'get',
  })
}
export function listAll() {
  return request({
    url: '/center-service/center/customSwitch/listAll',
    method: 'get',
  })
}
export function edit(data) {
  return request({
    url: '/center-service/center/customSwitch/edit',
    method: 'post',
    params: data
  })
}
