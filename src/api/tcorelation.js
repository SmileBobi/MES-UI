import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/tcoGaugeMachine/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/tcoGaugeMachine/add',
    method: 'post',
    data
  })
}
export function edit(data) {
  return request({
    url: '/center-service/center/tcoGaugeMachine/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/tcoGaugeMachine/delete',
    method: 'post',
    params: data
  })
}
