import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/examQuestionBank/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/examQuestionBank/add',
    method: 'post',
    data,
    responseType: 'upload'
  })
}


export function del(data) {
  return request({
    url: '/center-service/center/examQuestionBank/delete',
    method: 'post',
    params: data
  })
}
