import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/userExam/pageQuery',
    method: 'post',
    data
  })
}
export function saveAnswer(data) {
  return request({
    noLoading: true,
    url: '/center-service/center/userExam/saveAnswer',
    method: 'post',
    data
  })
}
export function startExam(data) {
  return request({
    noLoading: true,
    url: '/center-service/center/userExam/startExam',
    method: 'post',
    params: data
  })
}
export function submitPaper(data) {
  return request({
    noLoading: true,
    url: '/center-service/center/userExam/submitPaper',
    method: 'post',
    data
  })
}

export function getScore(data) {
  return request({
    noLoading: true,
    url: '/center-service/center/userExam/getScore',
    method: 'get',
    params: data
  })
}
