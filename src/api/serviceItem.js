import request from '@/utils/request'

export function pageQuery(data) {
  return request({
    url: '/center-service/center/gaugeUpkeepItems/pageQuery',
    method: 'post',
    data
  })
}

export function add(data) {
  return request({
    url: '/center-service/center/gaugeUpkeepItems/add',
    method: 'post',
    data
  })
}

export function del(data) {
  return request({
    url: '/center-service/center/gaugeUpkeepItems/delete',
    method: 'post',
    params:data
  })
}
export function allUpkeep(data) {
  return request({
    url: '/center-service/center/gaugeUpkeepItems/listAll',
    method: 'get',
    params:data
  })
}

