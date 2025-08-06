<template>
  <el-radio-group v-model="form[$attrs.prop]" v-bind="$attrs" v-on="$listeners">
    <el-radio
      v-for="(item, index) in options"
      :key="'radio' + index"
      :label="item[$attrs.optionValue || 'value']"
    >
      {{ item[$attrs.optionLabel || 'label'] }}
    </el-radio>
  </el-radio-group>
</template>

<script>
  export default {
    name: 'ItemRadio',
    props: {
      form: {
        type: Object,
        default: () => {}
      }
    },
    data() {
      return {
        options: []
      }
    },
    mounted() {
      this.initOptions()
    },
    methods: {
      async initOptions() {
        let type = this.$attrs.enum
        if (type) {
          this.options = this.$enum.getEnumList(type)
        } else {
          this.options = this.$attrs.options
        }
      }
    }
  }
</script>

<style scoped></style>
