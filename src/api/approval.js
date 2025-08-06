import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/CertificateApprovalUser/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/CertificateApprovalUser/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/CertificateApprovalUser/edit',
    method: 'post',
    data
  })
}
export function del(data) {
  return request({
    url: '/center-service/center/CertificateApprovalUser/delete',
    method: 'post',
    params: data
  })
}
