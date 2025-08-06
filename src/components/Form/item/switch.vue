<template>
  <el-switch
    v-model='form[$attrs.prop]'
    v-bind='$attrs'
    v-on='$listeners'/>
</template>

<script>
  export default {
    name: 'ItemSwitch',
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
