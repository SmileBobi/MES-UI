<template>
  <el-select
    v-model='form[$attrs.prop]'
    v-bind='$attrs'
    v-on='$listeners'
    :disabled="itemDisabled"
    style='width: 100%'>

    <el-option
      v-for='(item, index) in options'
      :key='"select" + index'
      :label='item[$attrs.optionLabel || "label"]'
      :value='item[$attrs.optionValue || "value"]'
      :disabled='item.disabled'></el-option>

  </el-select>
</template>

<script>
export default {
  name: 'ItemSelect',
  props: {
    form: {
      type: Object,
      default: () => {
      }
    },
  },
  watch: {
    '$attrs.options': {
      immediate: true,
      handler(val = []) {
        this.options = val
      }
    }
  },
  data() {
    return {
      options: []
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
  mounted() {
    this.initOptions()
  },
  methods: {
    async initOptions() {
      let type = this.$attrs.enum;
      if (type) {
        this.options = this.$enum.getEnumList(type)
      } else {
        this.options = this.$attrs.options
      }
    }
  }
}
</script>

<style scoped>

</style>
