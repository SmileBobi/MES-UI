import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/target/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/target/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/target/edit',
    method: 'post',
    data
  })
}

// export function handle(data) {
//   return request({
//     url: '/center-service/center/target/handle',
//     method: 'post',
//     data
//   })
// }

export function del(params) {
  return request({
    noErrorMessage: true,
    url: '/center-service/center/target/delete',
    method: 'post',
    params: params
  })
}

export function audit(params) {
  return request({
    noErrorMessage: true,
    url: '/center-service/center/target/audit',
    method: 'post',
    params: params
  })
}

export function cancelAudit(params) {
  return request({
    noErrorMessage: true,
    url: '/center-service/center/target/cancelAudit',
    method: 'post',
    params: params
  })
}

export function detail(params) {
  return request({
    url: '/center-service/center/target/detail',
    method: 'post',
    params
  })
}
