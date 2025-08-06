<template>
  <div>
    <custom-dialog ref="dialog" :title="title" :width="width" @visible-changed="handleVisibleChanged" append-to-body>
      <template #default>
        <slot></slot>
      </template>
      <template #contain>
        <custom-form ref="queryForm"
                     :form-config="queryFormConfig"
                     :model="queryFormData"
                     :label-width="queryFormLabelWidth"
                     :rules="queryFormRules"
                     submit-text="查询"
                     @reset="reset"
                     @submit="query"></custom-form>

        <custom-table :columns="tableColumns"
                      :data="tableData"
                      :total="total"
                      :page-index="pageIndex"
                      :page-size="pageSize"
                      checkbox
                      @onSelect="handleOnSelect"
                      @page-change="handlePageChange"
                      @size-change="handlePageSizeChange">
        </custom-table>
      </template>
    </custom-dialog>
  </div>
</template>

<script>
export default {
  name: "SelectForm",
  props: {
    /******** 弹窗信息 *********/
    title: String,
    width: '800px',
    /******** 查询表单 *********/
    queryFormLabelWidth: {type: String, default: '0'},
    queryFormData: {type: Object, required: true},
    queryFormConfig: {type: Array, required: true},
    queryFunction: {type: Function, required: true},
    queryFormReset: {type: [Boolean, String]},
    queryFormRules: Object,
    /******* 结果列表 ********/
    tableColumns: {type: Array, required: true},
  },
  data() {
    return {
      pageIndex: 1,
      pageSize: 10,
      tableData: [],
      total: 0,
      queryParamChanged: false
    }
  },
  watch: {
    queryFormData: {
      handler: function (newVal, oldVal) {
        if (!_.isEqual(newVal, oldVal)) {
          this.queryParamChanged = true
        }
      },
      deep: true
    }
  },
  methods: {
    reset() {
      this.$emit('reset')
    },
    query(formData) {
      let params = {}
      Object.assign(params, formData)
      if (this.queryParamChanged) {
        params.pageIndex = 1
        params.pageSize = 10
      } else {
        params.pageIndex = this.pageIndex
        params.pageSize = this.pageSize
      }
      this.queryFunction(params)
        .then(res => {
          this.queryParamChanged = false
          this.tableData = res.data.data
          this.total = res.data.total
          this.pageIndex = res.data.pageIndex
          this.pageSize = res.data.pageSize
          this.$emit('query-success', params, res)
        })
    },
    handleOnSelect(val) {
      this.$refs.dialog.changeDisplay()
      this.$emit('onSelect', val[0])
    },
    handlePageChange(pageIndex) {
      this.pageIndex = pageIndex
      this.query(this.queryFormData)
    },
    handlePageSizeChange(pageSize) {
      this.pageSize = pageSize
      this.query(this.queryFormData)
    },
    handleVisibleChanged(visible) {
      this.query(this.queryFormData)
    }
  }
}
</script>

<style scoped>

</style>
