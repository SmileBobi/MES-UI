import Vue from 'vue'

Vue.directive('el-select-loadmore', {
  bind(el, binding) {
    let self = this
    const SELECT_WRAP_DOM = el.querySelector(
      '.el-select-dropdown .el-select-dropdown__wrap'
    )
    SELECT_WRAP_DOM.addEventListener('scroll', function () {
      const condition =
        this.scrollHeight - this.scrollTop - 1 <= this.clientHeight
      if (condition) binding.value()
    })
  }
})
