import request from '@/utils/request'
export function gaugeYieldPageQuery(data) {
  return request({
    url: '/center-service/stationWarning/gaugeYieldPageQuery',
    method: 'post',
    data: data
  })
}
