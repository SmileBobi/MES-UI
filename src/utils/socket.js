import Events from './events'
import network from '@/config/net.config'

function validateParam(options ={}) {
  if (!window.WebSocket) {
    throw new Error('浏览器不支持 WebSocket')
  }
  if (!options.api) {
    throw new Error('缺少API参数')
  }
  return true
}

export default class Socket extends Events{
  constructor(options = {}) {
    super()
    validateParam(options)
    this.options = {
      server: network.WS_HOST + options.api,
      reconnect: true,
      reconnectDelay: 3000
    }
    this.isConnected = false
    this.ws = null
    this.reconnectTimer = null
    this.connect()
  }

  /**
   * 建立连接
   */
  connect() {
    const o = this.options
    console.log('server', o.server)
    this.ws = new WebSocket(o.server)
    this.ws.onmessage = this.handleMessage.bind(this)
    this.ws.onopen = this.handleOpen.bind(this)
    this.ws.onclose = this.handleClose.bind(this)
    this.ws.onerror = this.handleError.bind(this)
  }

  /**
   * 重新连接
   */
  reconnect() {
    clearTimeout(this.reconnectTimer)
    if (this.isConnected) return
    this.connect()
  }

  delayReconnect() {
    this.isConnected = false
    this.reconnectTimer = setTimeout(() => {
      this.reconnect()
    }, this.options.reconnectDelay)
  }

  /**
   * 连接成功触发
   */
  handleOpen() {
    this.isConnected = true
    this.$emit('open', this)
  }

  /**
   * 收到消息时触发
   */
  handleMessage(evt) {
    let info = evt.data
    if (info) {
      const regex = /^\{[\W\w]*\}$/
      info = regex.test(info) ? JSON.parse(info) : info
    }
    this.$emit('message', info)
  }

  /**
   * 连接关闭触发
   */
  handleClose() {
    this.$emit('close', this)
    this.options.reconnect && this.delayReconnect()
  }

  /**
   * 连接错误时触发
   */
  handleError(e) {
    console.log('连接异常', e)
    this.$emit('error', this)
    this.delayReconnect()
  }

  /**
   * 发送消息
   */
  send(message = Object | String) {
    const str = typeof message === 'object' ? JSON.stringify(message) : message
    this.ws.send(str)
  }

  /**
   * 获取websocket状态
   */
  getState() {
    // 0-未连接；1-已连接；2-正在关闭；3-已关闭或连接打不开
    return this.ws.readyState
  }

  /**
   * 关闭连接
   */
  close() {
    let state = this.getState()
    if (state === 1) {
      this.ws.close()
    }
  }

  destroy() {
    this.close()
    this.ws.onmessage = null
    this.ws.onopen = null
    this.ws.onclose = null
    this.ws.onerror = null
    this.ws = null
  }

}


