<template>
  <div class='custom-float' :class='floatClasses'>
    <slot></slot>
  </div>
</template>

<script>
  export default {
    name: 'CustomFloat',
    provide() {
      return {
        wrapper: this,
      }
    },
    props: {
      // 左右翻转
      reverse: { type: Boolean, default: false },
      // 高度100%
      fit: { type: Boolean, default: false },
    },
    computed: {
      floatClasses() {
        return {
          'custom-float--fit': this.fit,
        }
      },
    },
  }
</script>

<style scoped>
  .custom-float--fit {
    height: 100%;
  }
</style>
