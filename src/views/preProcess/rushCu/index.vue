<template>
  <div>
    <curd-page
      ref="pageRef"
      :table-columns="tableColumns"
      :query-function="pageQueryFunction"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      @operationChange="operationChange"
      curdFormLabelWidth="120px"
      dialogWidth="850px"
      checkbox
      @onSelect="handleSelectionChange"
      export-identifier="CuRecordsExport"
      export-file-name="冲Cu数据"
    >
      <template #more-actions>
        <el-button @click="operationClick('allow')">允许跨订单使用</el-button>
        <el-button @click="operationClick('cancel')">取消跨订单使用</el-button>
      </template>
      <template #more-operations="scope">
        <Repair
          :print-type="printType"
          :isEditPrintNum="true"
          :editPrintNumToDefalut="printNum"
          :rowData="scope.row"
          :printTitle="printTitle"
        />
      </template>
    </curd-page>
    <custom-result
      :dialogVisible="resultVisible"
      :tableData="resultInfo.resultInfo"
      :tableColumns="resultTableColums"
      :success-total="resultInfo.successCount"
      :fail-total="resultInfo.failCount"
      @onClose="closeCustomResult"
    ></custom-result>
  </div>
</template>

<script>
  import { pageQuery, updateCrossOrder } from '@/api/preProcess/rushCu'
  import Repair from '@/components/Printer/repair'

  export default {
    name: 'feeding',
    components: { Repair },
    data() {
      return {
        printTitle: '冲Cu',
        printNum: 1,
        operation: '',
        pageQueryFunction: pageQuery,
        resultVisible: false,
        resultInfo: {
          successTotal: 0,
          failTotal: 0,
          result: []
        },
        handleInfo: {
          identifyingList: [],
          status: ''
        },
        resultTableColums: [
          {
            label: '状态',
            prop: 'result',
            enumType: 'HANDLE_RESULT_STATUS',
            width: 80
          },
          { label: '信息', prop: 'message' }
        ],
        queryFormData: {
          orderId: '',
          deviceCode: '',
          rawMaterialBatch: '',
          materialCode: '',
          createNickname: '',
          createTimeInterval: [],
          gaugeCode: '',
          turnoverLabel: ''
        },
        tableColumns: [
          { label: '序号', type: 'index', width: '50' },
          { label: '订单编码', prop: 'orderId' },
          { label: '物料编码', prop: 'materialCode' },
          { label: '设备编号', prop: 'deviceCode' },
          { label: '产线', prop: 'productionLine' },
          { label: '模/治具编码', prop: 'gaugeCode', width: 120 },
          { label: '班次', prop: 'shift' },
          { label: '原料标签', prop: 'materialLabel', width: 160 },
          { label: '原料料号', prop: 'rawMaterialCode' },
          { label: '原料批次', prop: 'rawMaterialBatch' },
          { label: '周转标签', prop: 'turnoverLabel', width: 160 },
          { label: '周转数量', prop: 'turnoverQuantity' },
          { label: '使用数量', prop: 'usedNumber' },
          {
            label: '是否允许跨订单使用',
            prop: 'crossOrderDesc',
            width: 160
          },
          { label: '操作人', prop: 'createUser' },
          { label: '操作时间', prop: 'createTime', width: 180 }
        ],
        /******* 查询结果展示 ********/
        selectedRows: [],
        butDisable: true
      }
    },
    computed: {
      queryFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'orderId',
            placeholder: '订单编码'
          },
          {
            itemType: 'input',
            prop: 'deviceCode',
            placeholder: '设备编号'
          },
          {
            itemType: 'input',
            prop: 'rawMaterialBatch',
            placeholder: '原料批次'
          },
          {
            itemType: 'input',
            prop: 'materialCode',
            placeholder: '物料编码'
          },
          {
            itemType: 'input',
            prop: 'gaugeCode',
            placeholder: '模/治具编码'
          },

          {
            itemType: 'input',
            prop: 'turnoverLabel',
            placeholder: '周转标签'
          },
          {
            itemType: 'input',
            prop: 'createNickname',
            placeholder: '操作人'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '操作开始时间',
            endPlaceholder: '操作结束时间'
          }
        ]
      },
      printType() {
        return 'cu'
      }
    },
    mounted() {},
    methods: {
      operationChange(operation) {
        this.operation = operation
        console.log('operation:', operation)
      },
      handleSelectionChange(val) {
        this.selectedRows = val
        // if (this.selectedRows.length > 0) {
        //   this.butDisable = false
        // } else {
        //   this.butDisable = true
        // }
      },
      async operationClick(type) {
        if (this.selectedRows.length <= 0) {
          this.$message.warning('请选择数据！')
          return
        }
        //允许
        if (type == 'allow') {
          this.handleInfo.status = 1
        }
        //取消
        if (type == 'cancel') {
          this.handleInfo.status = 0
        }

        this.handleInfo.identifyingList = []
        await this.selectedRows.forEach((item, index) => {
          console.log('item', item)
          this.handleInfo.identifyingList.push(item.id)
        })

        await updateCrossOrder(this.handleInfo)
          .then((res) => {
            if (res && res.success) {
              this.resultInfo = res.data
              this.$refs['pageRef'].query(this.queryFormData)
              this.resultVisible = true
            }
          })
          .catch((err) => {
            this.$message.error(err.message)
          })

        this.selectedRows = []
      },
      closeCustomResult(val) {
        if (!val) {
          this.resultVisible = false
        }
      }
    }
  }
</script>

<style scoped></style>
