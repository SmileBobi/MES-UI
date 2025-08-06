import SockJS from 'sockjs-client'
import Stomp from 'stompjs'
import network from '@/config/net.config'

export default {
  // 是否启用日志，默认不启用
  debug: false,
  // 客户端连接信息
  stompClient: {},
  // 初始化
  init(callback, failCallback) {
    const socket = new SockJS(network.HTTP_HOST + '/ws')
    this.stompClient = Stomp.over(socket)
    this.stompClient.hasDebug = this.debug
    this.stompClient.connect({}, suce => {
      this.console('连接成功，信息如下：' + this.stompClient)
      if (callback) {
        callback()
      }
    }, err => {
      if (err) {
        this.console('连接失败，')
        if (failCallback) {
          failCallback(err)
        }
      }
    })
  },
  // 订阅
  sub(address, callback) {
    if (!this.stompClient.connected) {
      this.console('没有连接，无法订阅')
      return
    }
    this.stompClient.subscribe(address, message => {
      // this.console(address + '订阅消息通知，信息如下', message)
      let data = message.body
      callback(data)
    })
  },
  // 取消订阅
  unSub(address) {
    if (!this.stompClient.connected) {
      this.console('没有连接，无法取消订阅' + address)
      return
    }
    this.stompClient.unsubscribe(address)
    this.console('取消订阅成功，address : ' + address)
  },
  // 断开连接
  disconnect(callback) {
    if (!this.stompClient.connected) {
      this.console('没有连接，无法断开连接')
      return
    }
    this.stompClient.disconnect(() => {
      console.log('断开成功')
      if (callback) {
        callback()
      }
    })
  },
  // 监控连接状态，没有连接时重连
  reconnect(time, callback, failCallback) {
    setInterval(() => {
      if (!this.stompClient.connected) {
        this.console('重新连接中...')
        this.init(callback, failCallback)
      }
    }, time * 1000)
  },
  console(msg) {
    if (this.debug) {
      console.log(msg)
    }
  }
}
