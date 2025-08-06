<template>
  <div>
    <slot></slot>
    <el-dialog :visible.sync="visible"
               v-if="visible"
               v-bind="$attrs"
               v-on="$listeners"
    >
      <slot name="contain"></slot>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: "CustomDialog",
  data() {
    return {
      visible: false,
      reference: undefined
    }
  },
  methods: {
    changeDisplay() {
      this.visible = !this.visible
      this.$emit('visible-changed', this.visible)
    }
  },
  mounted() {
    if (this.$slots.default) {
      this.reference = this.$slots.default[0].elm
    }
    if (this.reference) {
      this.reference.addEventListener('click', this.changeDisplay, false)
    }
  },
  beforeDestroy() {
    if (this.reference) {
      this.reference.removeEventListener('click', this.changeDisplay, false)
    }
  }
}
</script>

<style scoped>

</style>
