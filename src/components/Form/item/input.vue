<template>
  <el-input
    v-model="form[$attrs.prop]"
    v-bind="$attrs"
    v-on="$listeners"
    :disabled="itemDisabled"
    @click.native="clickFun"
    @keyup.native="change"
  ></el-input>
</template>

<script>
  export default {
    name: 'ItemInput',
    props: {
      form: {
        type: Object,
        default: () => {}
      }
    },
    computed: {
      itemDisabled() {
        let disabled = this.$attrs.disabled
        if (disabled) {
          if (typeof disabled === 'function') {
            return disabled(this.form)
          } else {
            return disabled
          }
        } else {
          return false
        }
      }
    },
    methods: {
      change() {
        if (this.$attrs.type === 'int') {
          // eslint-disable-next-line vue/no-mutating-props
          this.form[this.$attrs.prop] = this.form[this.$attrs.prop].replace(
            /[^\d]/g,
            ''
          )
        }
      },
      clickFun() {
        if (this.$attrs.clickFunction) {
          this.$attrs.clickFunction()
        }
      }
    }
  }
</script>

<style scoped></style>
