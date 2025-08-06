<template>
  <el-checkbox-group
    v-bind='$attrs'
    v-on='$listeners'
    v-model='form[$attrs.prop]'
    >
    <el-checkbox
      v-for='(item, index) in $attrs.options'
      :key='"checkbox" + index'
      :label='item[$attrs.optionValue || "value"]'>
      {{ item[$attrs.optionLabel || 'label']}}
    </el-checkbox>
  </el-checkbox-group>
</template>

<script>
  export default {
    name: 'ItemCheckBox',
    inheritAttrs: false,
    props: {
      form: {
        type: Object,
        default: () => {}
      },
    },
  }
</script>

<style scoped>

</style>
