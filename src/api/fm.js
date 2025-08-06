import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/fm-service/fm/pageQuery',
    method: 'post',
    data
  })
}

export function getDownloadUrl(params) {
  return request({
    url: '/fm-service/fm/download',
    method: 'post',
    params
  })
}

export function downloadTemplate(params) {
  return request({
    url: '/fm-service/fm/downloadTemplate',
    method: 'get',
    params,
    responseType: 'blob'
  })
}
export function createExportTask(data) {
  return request({
    url: '/fm-service/fm/createExportTask',
    method: 'post',
    data
  })
}

export function downloadZipTemplate(params) {
  return request({
    url: '/fm-service/fm/downloadZipTemplate',
    method: 'get',
    params,
    responseType: 'blob'
  })
}

export function createZipExportTask(data) {
  return request({
    url: '/fm-service/fm/createZipExportTask',
    method: 'post',
    data
  })
}
