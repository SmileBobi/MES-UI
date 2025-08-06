/**
 * @description 导出默认网路配置
 **/
// const SERVER_IP = '127.0.0.1:9080'
// const SERVER_IP = '192.168.240.12:9080'
// const SERVER_IP = '192.168.202.225:9080'
const SERVER_IP = '192.168.2.24:9080'
// const SERVER_IP = '172.168.100.109:9080'
// const SERVER_IP = '172.168.100.86:9080'

const HTTP_HOST = 'http://' + SERVER_IP
const WS_HOST = 'ws://' + SERVER_IP
const network = {
  // 默认的接口地址
  baseURL: '',
  //配后端数据的接收方式application/json;charset=UTF-8或者application/x-www-form-urlencoded;charset=UTF-8
  contentType: 'application/json;charset=UTF-8',
  //消息框消失时间
  messageDuration: 3000,
  //最长请求时间
  requestTimeout: 60000,
  //登录失效code
  invalidCode: '99990004',
  //无权限code
  noPermissionCode: 401,
  // websocket地址
  WS_HOST: WS_HOST,
  // http地址
  HTTP_HOST: HTTP_HOST
}
module.exports = network
