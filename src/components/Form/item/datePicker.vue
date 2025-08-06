<template>
  <el-date-picker
    v-model='form[$attrs.prop]'
    v-bind='$attrs'
    v-on='$listeners'
    :type='$attrs.type || "date"'
    :range-separator='$attrs.rangeSeparator || "至"'
    :start-placeholder='$attrs.startPlaceholder || `开始时间`'
    :end-placeholder='$attrs.endPlaceholder || `结束日期`'
    style='width: 100%'
    :placeholder='$attrs.placeholder || "选择日期"'
  >

  </el-date-picker>
</template>

<script>
  export default {
    name: 'ItemDatePicker',
    inheritAttrs: false,
    props: {
      form: {
        type: Object,
        default: () => {
        },
      },
    },
  }
</script>

<style scoped>

</style>
