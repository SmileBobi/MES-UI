import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/shippingLabel/pageQuery',
    method: 'post',
    data
  })
}


