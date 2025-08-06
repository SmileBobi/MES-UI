<!--  喷码重绘  -->
<template>
  <div>
    <curd-page
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :headerAction="false"
      ref="curdPage"
      checkbox
      @onSelect="handleSelectionChange"
      :tableTitle="tableTitle"
      dialog-width="900px"
      :show-operation="false"
      export-identifier="CodeRepaintExport"
      export-file-name="喷码重绘数据"
    >
      <template #more-actions>
        <custom-upload
          identifier="codeRepaintImport"
          template-file-name="喷码重绘模板文件"
        >
          <el-button style="margin: 0 10px">导入</el-button>
        </custom-upload>
        <el-button @click="operation()">删除</el-button>
      </template>
    </curd-page>
    <custom-result
      :dialogVisible="resultVisible"
      :tableData="resultInfo.result"
      :tableColumns="resultTableColums"
      :success-total="resultInfo.successTotal"
      :fail-total="resultInfo.failTotal"
      @onClose="closeCustomResult"
    ></custom-result>
  </div>
</template>

<script>
  import { pageQuery, handle } from '@/api/codeRepaint'

  export default {
    name: 'Material',
    data() {
      return {
        handleInfo: {
          codeRepaints: []
        },
        resultInfo: {
          successTotal: 0,
          failTotal: 0,
          result: []
        },
        resultVisible: false,
        tableTitle: '物料列表',
        pageQueryFunction: pageQuery,
        queryFormData: {
          orderId: '',
          materialCode: '',
          oldProductionCode: '',
          newProductionCode: '',
          keepWorkProcedureName: '',
          createNickname: '',
          createTimeInterval: []
        },
        tableColumns: [
          { label: '序号', prop: 'id', width: 80 },
          { label: '订单号', prop: 'orderId' },
          { label: '料号', prop: 'materialCode' },
          { label: '原序列号', prop: 'oldProductionCode' },
          { label: '新序列号', prop: 'newProductionCode' },
          { label: '保留至工序', prop: 'keepWorkProcedureName' },
          { label: '可否重绘', prop: 'isRepaint', enumType: 'IS_REPAINT' },
          { label: '创建时间', prop: 'createTime' }
          // { label: '创建人', prop: 'createUser' }
        ],
        resultTableColums: [
          { label: '操作', prop: 'operation', width: 160 },
          {
            label: '状态',
            prop: 'result',
            enumType: 'HANDLE_RESULT_STATUS',
            width: 80
          },
          { label: '信息', prop: 'info' }
        ],
        selectedMaterial: [] //选中的数据
      }
    },
    computed: {
      queryFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'orderId',
            placeholder: '订单号'
          },
          {
            itemType: 'input',
            prop: 'materialCode',
            placeholder: '料号'
          },
          {
            itemType: 'input',
            prop: 'oldProductionCode',
            placeholder: '原序列号'
          },
          {
            itemType: 'input',
            prop: 'newProductionCode',
            placeholder: '新序列号'
          },
          {
            itemType: 'input',
            prop: 'keepWorkProcedureName',
            placeholder: '工序'
          },
          { itemType: 'input', prop: 'createNickname', placeholder: '创建人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            span: 2
          }
        ]
      }
    },
    created() {
      let start = this.dayjs().subtract(7, 'day').format('YYYY-MM-DD HH:mm:ss')
      let end = this.dayjs().format('YYYY-MM-DD HH:mm:ss')
      this.queryFormData.createTimeInterval = [start, end]
    },
    methods: {
      closeCustomResult(val) {
        if (!val) {
          this.resultVisible = false
        }
      },
      delRow(data) {
        this.selectedMaterial = []
        this.selectedMaterial.push(data)
        this.operation()
      },
      handleSelectionChange(val) {
        this.selectedMaterial = []
        this.selectedMaterial = val
      },
      async operation() {
        if (this.selectedMaterial.length <= 0) {
          this.$message.warning('请选择数据！')
          return
        }
        this.handleInfo.codeRepaints = []

        await this.selectedMaterial.forEach((item, index) => {
          console.log('item', item)
          this.handleInfo.codeRepaints.push(item)
        })

        await handle(this.handleInfo)
          .then((res) => {
            if (res && res.success) {
              this.resultInfo = res.data
              this.$refs['curdPage'].query(this.queryFormData)
              this.resultVisible = true
            }
          })
          .catch((err) => {
            this.$message.error(err.message)
          })

        this.selectedMaterial = []
        this.handleInfo.ids = []
      }
    }
  }
</script>

<style scoped>
  .el_col_import {
    margin-left: -68px;
  }
</style>
