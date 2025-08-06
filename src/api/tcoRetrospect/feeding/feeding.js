import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/fedding/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/fedding/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/fedding/edit',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/fedding/delete',
    method: 'post',
    params: data
  })
}

export function getMaterialByCode(data) {
  return request({
    url: '/center-service/center/material/detail',
    method: 'get',
    params: data
  })
}

export function confirm(data) {
  return request({
    url: '/center-service/fedding/confirm',
    method: 'post',
    params: data
  })
}

export function getClasses(data) {
  return request({
    url: '/center-service/fedding/getClasses',
    method: 'get',
    params: data
  })
}

export function feedingPrintRecordAdd(data) {
  return request({
    url: '/center-service/feedingPrintRecord/add',
    method: 'post',
    data
  })
}

export function getMaterialBill(data) {
  return request({
    url: '/center-service/materialBill/getByMaterialCode',
    method: 'get',
    params: data
  })
}

export function getMaterialBatch(data) {
  return request({
    url: '/center-service/materialBatch/pageQuery',
    method: 'post',
    data
  })
}
export function forward(data) {
  return request({
    url: '/center-service/fedding/forward',
    method: 'post',
    data
  })
}
