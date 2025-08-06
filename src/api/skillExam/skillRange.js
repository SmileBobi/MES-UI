import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/examinationScope/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/examinationScope/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/examinationScope/edit',
    method: 'post',
    data
  })
}
export function del(data) {
  return request({
    url: '/center-service/center/examinationScope/delete',
    method: 'post',
    params: data
  })
}
export function listAll() {
  return request({
    url: '/center-service/center/examinationScope/listAll',
    method: 'post',
  })
}
export function countByType(data) {
  return request({
    url: '/center-service/center/examQuestionBank/countByType',
    method: 'get',
    params: data
  })
}
export function listAllByMachineTypeName(data) {
  return request({
    url: '/center-service/center/examinationScope/listAllByMachineTypeName',
    method: 'post',
    params: data
  })
}
