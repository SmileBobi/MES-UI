import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/Certificate/pageQuery',
    method: 'post',
    data
  })
}

export function certificateUploadFile(data) {
  return request({
    url: '/fm-service/center/CertificateUploadFile/certificateUploadFile',
    method: 'post',
    data,
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/CertificateUploadFile/edit',
    method: 'post',
    data
  })
}
export function del(data) {
  return request({
    url: '/center-service/center/CertificateUploadFile/delete',
    method: 'post',
     data
  })
}
export function batchHandle(data) {
  return request({
    url: '/center-service/center/Certificate/batchHandle',
    method: 'post',
    data
  })
}

export function queryList(data) {
  return request({
    url: '/center-service/center/CertificateUploadFile/queryList',
    method: 'post',
   params: data
  })
}
