import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/fixedAsset/pageQuery',
    method: 'post',
    data
  })
}
