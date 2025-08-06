// this.$enum.getDescByValue
const Constant = {}

import { has } from 'lodash'

Constant.install = function (Vue, options) {
  const constantInfo = options.enumInfo || {}
  const Enum = {}
  Enum.getDescByValue = (enumType, value) => {
    if (!has(constantInfo, enumType)) {
      return ''
    }
    let constantItem = constantInfo[enumType]
    for (let item of constantItem) {
      if (String(item.value) === String(value)) {
        return item.label
      }
    }
    return ''
  }

  Enum.getEnumList = (enumType) => {
    return constantInfo[enumType]
  }

  Vue.prototype.$enum = Enum
}

export default Constant
