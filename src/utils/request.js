import Vue from 'vue'
import axios from 'axios'
import {
  baseURL,
  contentType,
  invalidCode,
  loginInterception,
  noPermissionCode,
  requestTimeout,
  noLoading
} from '@/config'
import store from '@/store'
import qs from 'qs'
import router from '@/router'
import { tokenTableName } from '@/config'

let loadingInstance

/**

 * @description 处理code异常
 * @parma {*} config
 * @param {*} code
 * @param {*} msg
 */
const handleCode = (config, code, msg) => {
  switch (code) {
    case invalidCode:
      Vue.prototype.$baseMessage(msg || `后端接口${code}异常`, 'error')
      store.dispatch('user/resetAccessToken').catch(() => { })
      if (loginInterception) {
        router.push({ path: '/login' }).catch(() => { })
      }
      break
    case noPermissionCode:
      router.push({ path: '/401' }).catch(() => { })
      break
    default:
      if (!config.noErrorMessage) {
        Vue.prototype.$baseMessage(msg || `后端接口${code}异常`, 'error')
      }
      break
  }
}

const instance = axios.create({
  baseURL,
  timeout: requestTimeout,
  headers: {
    'Content-Type': contentType
  }
})

instance.interceptors.request.use(
  (config) => {
    // let tokenName = store.getters['user/tokenName']
    let tokenName = tokenTableName
    let tokenValue = store.getters['user/accessToken']
    if (tokenName && tokenValue) {
      config.headers[tokenName] = tokenValue
    }

    //这里会过滤所有为空、0、false的key，如果不需要请自行注释
    if (config.data)
      config.data = Vue.prototype.$baseLodash.omitBy(
        config.data,
        (val) => val === '' || val === [] || val === {}
      )
    if (
      config.data &&
      config.headers['Content-Type'] ===
      'application/x-www-form-urlencoded;charset=UTF-8'
    )
      config.data = qs.stringify(config.data)
    if (config.responseType === 'upload') {

      config.headers['Content-Type'] = { 'Content-Type': 'multipart/form-data' }
      const formData = new FormData();
      for (let key in config.data) {
        if (key === 'files') {
          config.data[key].forEach((file) => {
            formData.append('files', file)
          })
        } else {
          formData.append(key, config.data[key])
        }
      }
      config.data = formData
    }
    let include = noLoading.some((item) => config.url.includes(item))
    let currentRoute = store.state.routes.currentRoute
    let routeName = currentRoute ? currentRoute.name : ''
    if (!include && routeName !== 'BoardProduction') {
      loadingInstance = Vue.prototype.$baseLoading(6)
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

function handleResponse(data, config) {
  const { success, code, message } = data
  // 是否操作正常
  if (success) {
    return data
  } else {
    handleCode(config, code, message)
    return Promise.reject({ url: config.url, code, message })
  }
}

instance.interceptors.response.use(
  (response) => {
    if (loadingInstance) loadingInstance.close()

    const { data, config } = response
    // 如果是下载文件
    if (config.responseType === 'blob') {
      if (data.type === 'application/json') {
        let reader = new FileReader()
        reader.readAsText(data)
        reader.onload = () => {
          let msg = JSON.parse(reader.result)
          handleResponse(msg, config)
        }
        return Promise.reject('下载文件异常')
      } else {
        return data
      }
    }

    return handleResponse(data, config)
  },
  (error) => {
    if (loadingInstance) loadingInstance.close()
    const { response, message } = error
    if (error.response && error.response.data) {
      const { status, data } = response
      handleCode(status, data.msg || message)
      return Promise.reject(error)
    } else {
      let { message } = error
      if (message === 'Network Error') {
        message = '后端接口连接异常'
      }
      if (message.includes('timeout')) {
        message = '后端接口请求超时'
      }
      if (message.includes('Request failed with status code')) {
        const code = message.substr(message.length - 3)
        message = '后端接口' + code + '异常'
      }
      Vue.prototype.$baseMessage(message || `后端接口未知异常`, 'error')
      return Promise.reject(error)
    }
  }
)

export default instance
