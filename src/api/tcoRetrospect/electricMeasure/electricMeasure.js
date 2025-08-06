import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/tcoElectricalMeasurement/pageQuery',
    method: 'post',
    data
  })
}
