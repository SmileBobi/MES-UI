<template>
  <div style="display: inline">
    <el-input
      style="width: calc(100%)"
      @click.native="query"
      v-bind="$attrs"
      v-on="$listeners"
    >
      <i slot="suffix" class="el-input__icon el-icon-search" />
    </el-input>
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      @close="dialogClose"
      width="80%"
    >
      <custom-form
        ref="queryForm"
        :form-config="queryFormConfig"
        :model="queryFormData"
        :label-width="queryFormLabelWidth"
        submit-text="查询"
        @reset="reset"
        @submit="query"
      ></custom-form>
      <custom-table
        :columns="tableColumns"
        :data="tableData"
        :total="total"
        :checkbox="true"
        :radio="true"
        @onSelect="selectFunction"
        :page-index="pageConfig.pageIndex"
        :page-size="pageConfig.pageSize"
        @page-change="handlePageChange"
        @size-change="handlePageSizeChange"
        toolbar
      ></custom-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="confirm">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  export default {
    name: 'InputSearch',
    props: {
      /******* 查询表单 ********/
      queryFormLabelWidth: { type: String, default: '0' },
      queryFormData: { type: Object, required: true },
      queryFormConfig: { type: Array, required: true },
      queryFunction: { type: Function, required: true },
      queryFormReset: { type: [Boolean, String] },
      operationWidth: { type: String },
      dialogWidth: { type: String, default: '60%' },
      tableColumns: { type: Array, required: true },
      status: { type: Number, default: null },
      dialogTitle: {
        type: String,
        default: '标题'
      }
    },
    data() {
      return {
        dialogVisible: false,
        tableData: [],
        selectData: [],
        total: 0,
        pageConfig: {
          pageIndex: 1,
          pageSize: 10
        }
      }
    },
    methods: {
      reset() {
        this.$emit('reset')
      },
      confirm() {
        if (this.selectData.length < 1) {
          this.$message.error('请选择订单')
          return
        }
        this.dialogVisible = false
        this.$emit('inputSearchChange', this.selectData[0])
      },
      selectFunction(selectData) {
        this.selectData = selectData
      },
      dialogClose() {
        this.tableData = []
        this.total = 0
        this.pageConfig = {
          pageIndex: 1,
          pageSize: 10
        }
        this.$refs.queryForm.$refs.customForm.resetFields()
      },
      query() {
        console.log(this.$attrs.disabled)
        if (this.$attrs && this.$attrs.disabled) {
          return
        }
        let params = {}
        Object.assign(params, this.queryFormData)
        params.pageIndex = this.pageConfig.pageIndex
        params.pageSize = this.pageConfig.pageSize
        this.queryFunction(params).then((res) => {
          this.dialogVisible = true
          this.total = res.data.total
          this.pageConfig.pageIndex = res.data.pageIndex
          this.pageConfig.pageSize = res.data.pageSize
          this.tableData = res.data.data
        })
      },
      handlePageChange(pageIndex) {
        this.pageConfig.pageIndex = pageIndex
        this.query()
      },
      handlePageSizeChange(pageSize) {
        this.pageConfig.pageSize = pageSize
        this.query()
      }
    }
  }
</script>

<style scoped></style>
