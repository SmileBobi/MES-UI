<template>
  <el-select
    v-bind="$attrs"
    filterable
    :filter-method="filterMethod"
    @visible-change="visibleChange"
    v-el-select-loadmore:rangeNumber="loadMore(rangeNumber)"
    v-on="$listeners"
    style="width: 100%"
    :reserve-keyword="reserveKeyword"
  >
    <el-option
      v-for="item in actualOptions"
      :label="item[optionLabel]"
      :key="item[optionValue]"
      :value="item[optionValue]"
      :disabled="item[optionDisabled]"
    ></el-option>
  </el-select>
</template>

<script>
  export default {
    name: 'FilterSelect',
    props: {
      options: Array,
      reserveKeyword: Boolean,
      optionLabel: {
        type: String,
        default: 'label'
      },
      optionValue: {
        type: String,
        default: 'value'
      },
      optionDisabled: Boolean
    },
    data() {
      return {
        originalOptions: [],
        rangeNumber: 10
      }
    },
    mounted() {
      this.originalOptions = this.recalcOptions(this.options)
    },
    watch: {
      options(val) {
        this.originalOptions = this.recalcOptions(val)
      }
    },
    computed: {
      actualOptions() {
        return _.slice(this.originalOptions, 0, this.rangeNumber)
      }
    },
    methods: {
      loadMore(rangeNumber) {
        return () => (this.rangeNumber += 10)
      },
      filterMethod(query) {
        console.log('query --->', query)
        if (query !== '') {
          this.originalOptions = this.options.filter((item) => {
            return (
              item[this.optionLabel]
                .toLowerCase()
                .indexOf(query.toLowerCase()) > -1 ||
              item[this.optionValue]
                .toLowerCase()
                .indexOf(query.toLowerCase()) > -1
            )
          })
        } else {
          this.originalOptions = this.options
        }
      },
      visibleChange(visible) {
        if (!visible) {
          this.originalOptions = this.recalcOptions(this.options)
        }
      },
      recalcOptions(val) {
        let list = Object.assign([], val)
        let value = this.$attrs.value
        if (value) {
          let index = list.map((item) => item[this.optionValue]).indexOf(value)
          if (index > -1) {
            list[0] = list.splice(index, 1, list[0])[0]
          }
        }
        return list
      }
    }
  }
</script>

<style scoped></style>
