import Vue from 'vue'
let callbackFunc
let scanStr = ''
let otherKeyCodeArray = []

let scanInputElement = undefined

export default {
  sub(scanInputId = undefined, otherKeyCodes = [], callback, type) {

    if (scanInputId) {
      scanInputElement = document.getElementById(scanInputId)
    }
    if (otherKeyCodes) {
      otherKeyCodeArray = otherKeyCodes
    } else {
      otherKeyCodeArray = []
    }
    callbackFunc = callback

    document.body.onkeydown = function (event) {
      // console.log('扫');
      // console.log(event ,Vue.swal ,Vue.swal.isVisible());
      if (Vue.swal && Vue.swal.isVisible()) {
        if (event.keyCode === 27) {
          Vue.swal.close()
        }
        return
      }
      // console.log('1');
      let target = event.target
      if (target !== document.body && target !== scanInputElement) {
        return
      }
      let keyCode = event.keyCode
      let keyCodePermit = true
      // console.log('2:',keyCode);
      if (keyCode >= 48 && keyCode <= 57) {
        // 数字
        keyCodePermit = false
      } else if (keyCode >= 65 && keyCode <= 90) {
        // 字母
        keyCodePermit = false
      } else if (keyCode == 189) {
        // 符号
        keyCodePermit = false
      } else if ((keyCode == 32 || keyCode == 8) && !type) {
        // 符号
        keyCodePermit = false
      }  else if (keyCode == 107 || keyCode == 187) {
        // 符号
        keyCodePermit = false
      } else if (keyCode === 13) {
        // Enter
        keyCodePermit = false
      } else if (_.indexOf(otherKeyCodeArray, keyCode) !== -1) {
        // other
        keyCodePermit = false
      }

      // console.log(event.key);
      if (keyCodePermit) {
        return
      }
      if (keyCode === 13) {
        try {
          callbackFunc(scanStr)
        } finally {
          scanStr = ''
        }
        return
      }
      scanStr = scanStr + event.key
    }
  },
  unSub() {
    document.body.onkeydown = undefined
    if (scanInputElement) {
      scanInputElement = undefined
    }
    if (scanStr) {
      scanStr = ''
    }
    if (otherKeyCodeArray) {
      otherKeyCodeArray = []
    }
  }
}
