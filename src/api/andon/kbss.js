import request from '@/utils/request'
// 机种产量编辑
export function modelOutputHandle(data) {
  return request({
    url: '/center-service/manageKanban/modelOutputHandle',
    method: 'post',
    data
  })
}
// 机种产量趋势编辑
export function modelOutputTrendHandle(data) {
  return request({
    url: '/center-service/manageKanban/modelOutputTrendHandle',
    method: 'post',
    data
  })
}
// 产品产量编辑
export function productOutputHandle(data) {
  return request({
    url: '/center-service/manageKanban/productOutputHandle',
    method: 'post',
    data
  })
}
// 查询所有产品物料
export function queryAllByName(data) {
  return request({
    url: '/center-service/center/material/queryAllByCode',
    method: 'get',
    params: data
  })
}


// 管理层看板查询机种
export function manageKanbanQuery(data) {
  return request({
    url: '/center-service/manageKanban/manageKanbanQuery',
    method: 'post',
    data
  })
}
// 管理层看板查询--产量达成率
export function productionAttainmentRate(data) {
  return request({
    url: '/center-service/manageKanban/productionAttainmentRate',
    method: 'post',
    data
  })
}
// 产品达成率编辑
export function achievementRateHandle(data) {
  return request({
    url: '/center-service/manageKanban/achievementRateHandle',
    method: 'post',
    data
  })
}
export function productionAttainmentRateTrend(data) {
  return request({
    url: '/center-service/manageKanban/productionAttainmentRateTrend',
    method: 'post',
    data
  })
}
// 产品达成率趋势编辑

export function productAchievementRateTrendHandle(data) {
  return request({
    url: '/center-service/manageKanban/productAchievementRateTrendHandle',
    method: 'post',
    data
  })
}

//管理层看板查询--不良统计
export function badStatistics(data) {
  return request({
    url: '/center-service/manageKanban/badStatistics',
    method: 'post',
    data
  })
}
//管理层看板查询--设备宕机次数统计
export function downTimeQuery(data) {
  return request({
    url: '/center-service/manageKanban/downTimeQuery',
    method: 'post',
    data
  })
}
//所有设备
export function equipmentQueryAll(data) {
  return request({
    url: '/center-service/equipment/queryAll',
    method: 'get',
    params: data
  })
}
