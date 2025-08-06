import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/examPaper/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/examPaper/add',
    method: 'post',
    data
  })
}

export function edit(data) {
  return request({
    url: '/center-service/center/examPaper/edit',
    method: 'post',
    data
  })
}
export function del(data) {
  return request({
    url: '/center-service/center/examPaper/delete',
    method: 'post',
    params: data
  })
}

export function savePendingUserIds(data) {
  return request({
    url: '/center-service/center/examPaper/savePendingUserIds',
    method: 'post',
    data
  })
}
export function distributePapers(data) {
  return request({
    url: '/center-service/center/examPaper/distributePapers',
    method: 'post',
    params: data
  })
}
export function examPaperDetail(data) {
  return request({
    url: '/center-service/center/examPaper/examPaperDetail',
    method: 'get',
    params: data
  })
}
export function collectPapers(data) {
  return request({
    url: '/center-service/center/examPaper/collectPapers',
    method: 'post',
    params: data
  })
}
