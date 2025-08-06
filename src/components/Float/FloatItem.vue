<template>
  <div class='custom-float-item' :class='floatItemClasses'>
    <slot></slot>
  </div>
</template>

<script>
  export default {
    name: 'CustomFloatItem',
    inject: {
      wrapper: {
        default: null,
      },
    },
    props: {
      // 浮动方向
      float: {
        type: String,
        default: 'left',
        validator(val) {
          return ['none', 'left', 'right'].includes(val)
        },
      },
    },
    computed: {
      floatItemClasses() {
        if (!this.wrapper) return
        let float = this.float
        if (this.wrapper.reverse) {
          float = this.float === 'right' ? 'left' : (this.float === 'left' ? 'right' : 'none')
        }
        return [
          `is-${float}`,
          {
            'is-fit': this.wrapper.fit,
          },
        ]
      },
    },
  }
</script>

<style scoped lang='scss'>
  .is-left {
    display: inline-block;
  }

  .is-right {
    display: inline-block;
    float: right;
  }

  .is-fit {
    height: 100%
  }
</style>
