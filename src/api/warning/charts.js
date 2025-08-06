import request from '@/utils/request'

export function queryAllReportWorkProcedure(data) {
  return request({
    url: '/center-service/center/prWorkProcedure/queryAllReportWorkProcedure',
    method: 'post',
    params: data
  })
}
export function getYieldTrend(data) {
  return request({
    url: '/center-service/center/EsReport/getYieldTrend',
    method: 'post',
    data
  })
}
