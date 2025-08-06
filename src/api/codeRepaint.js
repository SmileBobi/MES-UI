import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/codeRepaint/pageQuery',
    method: 'post',
    data
  })
}

export function handle(data) {
  return request({
    url: '/center-service/center/codeRepaint/delete',
    method: 'post',
    data
  })
}
export function queryByMaterialCode(data) {
  return request({
    url: '/center-service/center/workProcedure/queryByMaterialCode',
    method: 'get',
    params: data
  })
}

export function repaint(data) {
  return request({
    url: '/center-service/center/codeRepaint/repaint',
    method: 'post',
    data
  })
}
export function repaintCheck(data) {
  return request({
    url: '/center-service/center/codeRepaint/repaintCheck',
    method: 'post',
    data
  })
}


