import request from '@/utils/request'
// import { encryptedData } from '@/utils/encrypt'
// import { loginRSA, tokenName} from '@/config'

export async function login(data) {
  // if (loginRSA) {
  //   data = await encryptedData(data)
  // }
  return request({
    url: '/user-service/user/auth/login',
    method: 'post',
    data: {
      identification: data.username,
      password: data.password,
      type: data.type,
      equipmentId: data.equipmentId
    }
  })
}

export function getUserInfo() {
  return request({
    url: '/user-service/user/userManage/getCurrentUser',
    method: 'post'
  })
}

export function editPwd(data) {
  return request({
    url: '/user-service/user/userManage/editPassword',
    method: 'post',
    data
  })
}

export function logout() {
  return request({
    url: '/user-service/user/auth/logout',
    method: 'post'
  })
}

export function register() {
  return request({
    url: '/register',
    method: 'post'
  })
}

export function getUserList(data) {
  return request({
    url: '/user-service/user/userManage/getUserList',
    method: 'post',
    data
  })
}
export function listAvailable() {
  return request({
    url: '/user-service/user/userManage/listAvailable',
    method: 'get'
  })
}
