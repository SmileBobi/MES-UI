import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/gauge/pageQuery',
    method: 'post',
    data
  })
}

export function recordPageQuery(data) {
  return request({
    url: '/center-service/center/gaugeUpkeep/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/gauge/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/gauge/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/gauge/delete',
    method: 'post',
    params: data
  })
}

export function batchHandle(data) {
  return request({
    url: '/center-service/center/gauge/batchHandle',
    method: 'post',
    data
  })
}

export function addGaugeUpkeep(data) {
  return request({
    url: '/center-service/center/gauge/addGaugeUpkeep',
    method: 'post',
    params: data
  })
}

export function endGaugeUpkeep(data) {
  return request({
    url: '/center-service/center/gauge/endGaugeUpkeep',
    method: 'post',
    params: data
  })
}
//获取治具绑定的序列号个数
export function getGaugeBindNum(data) {
  return request({
    url: '/center-service/center/gauge/getGaugeBindNum',
    method: 'post',
    params: data
  })
}

export function listAvailableGauge(data) {
  return request({
    url: '/center-service/center/gauge/listAvailableGauge',
    method: 'get',
    params: data
  })
}

export function addGaugeMaintenance(data) {
  return request({
    url: '/center-service/center/gauge/addGaugeMaintenance',
    method: 'post',
    params: data
  })
}
export function addGaugeScrap(data) {
  return request({
    url: '/center-service/center/gauge/addGaugeScrap',
    method: 'post',
    params: data
  })
}

export function gaugeMaintenanceItems() {
  return request({
    url: '/center-service/center/gaugeMaintenanceItems/listAll',
    method: 'get',
  })
}

export function endGaugeMaintenance(data) {
  return request({
    url: '/center-service/center/gauge/endGaugeMaintenance',
    method: 'post',
    data
  })
}
export function addGaugeContinuedUse(data) {
  return request({
    url: '/center-service/center/gauge/addGaugeContinuedUse',
    method: 'post',
    params: data
  })
}
export function maintenanceRecordPageQuery(data) {
  return request({
    url: '/center-service/center/gaugeMaintenanceRecord/pageQuery',
    method: 'post',
    data
  })
}
export function batchHandleUseCount(data) {
  return request({
    url: '/center-service/center/gauge/batchHandleUseCount',
    method: 'post',
    data
  })
}
export function acceptanceUpdate(data) {
  return request({
    url: '/center-service/center/gauge/acceptanceUpdate',
    method: 'post',
    params: data
  })
}
export function maintenanceConfirm(data) {
  return request({
    url: '/center-service/center/gauge/maintenanceConfirm',
    method: 'post',
    data
  })
}
export function getGaugeReviewsByGaugeCode(data) {
  return request({
    url: '/center-service/center/gaugeReview/getGaugeReviewsByGaugeCode',
    method: 'post',
    params:data
  })
}
export function gaugeReview(data) {
  return request({
    url: '/center-service/center/gaugeReview/gaugeReview',
    method: 'post',
    data
  })
}
export function gaugeAccept(data) {
  return request({
    url: '/center-service/center/gaugeAccept/add',
    method: 'post',
    data
  })
}
export function endGaugeUpkeepNew(data) {
  return request({
    url: '/center-service/center/gauge/endGaugeUpkeepNew',
    method: 'post',
    data
  })
}
export function getGaugeEngineerByGaugeCode(data) {
  return request({
    url: '/center-service/center/gaugeEngineer/pageQuery',
    method: 'post',
    data
  })
}
export function getGaugeAcceptByGaugeCode(data) {
  return request({
    url: '/center-service/center/gaugeAccept/pageQuery',
    method: 'post',
    data
  })
}
export function getResumeByGaugeCode(data) {
  return request({
    url: '/center-service/center/gauge/getResumeByGaugeCode',
    method: 'get',
    params:data
  })
}
export function batchHandleUseCountNew(data) {
  return request({
    url: '/center-service/center/gauge/batchHandleUseCountNew',
    method: 'post',
    data
  })
}

export function gaugeSpotCheck(data) {
  return request({
    url: '/center-service/center/gaugeSpotCheck/pageQuery',
    method: 'post',
    data
  })
}
export function gaugeSheetAll(data) {
  return request({
    url: '/center-service/center/gaugeSheet/queryAll',
    method: 'post',
    data
  })
}
export function listNoReportGauge(data) {
  return request({
    url: '/center-service/center/gauge/listNoReportGauge',
    method: 'get',
    params:data
  })
}
