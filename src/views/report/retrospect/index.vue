<template>
  <div>
    <list-page
      :table-columns="tableColumns"
      :show-operation="false"
      export-file-name="序列号追溯"
      :export-data-analyse="exportDataAnalyse"
      :query-function="queryFunction"
      :query-form-rules="queryFormRules"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
    ></list-page>
  </div>
</template>

<script>
  import { retrospect } from '@/api/report/report'

  export default {
    name: 'index',
    data() {
      return {
        queryFunction: retrospect,
        queryFormData: {
          materialProductionCode: ''
        },
        queryFormConfig: [
          {
            itemType: 'input',
            prop: 'materialProductionCode',
            placeholder: '序列号'
          }
        ],
        queryFormRules: {
          materialProductionCode: [
            { required: true, message: '序列号不能为空', trigger: 'blur' }
          ]
        },
        tableColumns: [
          { label: '序列号', prop: 'materialProductionCode' },
          { label: '生产订单编码', prop: 'orderId' },
          { label: '物料编码', prop: 'materialCode' },
          {
            label: '物料名称',
            prop: 'materialName',
            formatter: (value) => {
              return value.orderInfo.materialName
            }
          },
          { label: '单据类型', prop: 'reportType', enumType: 'REPORT_TYPE' },
          { label: '单据编码', prop: 'reportId' },
          { label: '设备编码', prop: 'equipmentId' },
          { label: '设备名称', prop: 'equipmentName' },
          {
            label: '焊接治具编码',
            prop: 'extraInfo',
            formatter: (value) => {
              let desc = this.$enum.getDescByValue(
                'REPORT_TYPE_FIXTURE',
                value.reportType
              )
              if (desc != null && desc != '') {
                return value.extraInfo
              }
              return ''
            }
          },
          { label: 'OK/NG', prop: 'result', enumType: 'OK_NG' },
          { label: 'TCO LOT1', prop: 'tcoLot1', width: '100px' },
          { label: 'TCO LOT2', prop: 'tcoLot2', width: '100px' },
          { label: 'TCO LOT3', prop: 'tcoLot3', width: '100px' },
          { label: '所属产线', prop: 'productionLineName' },
          { label: '过站时间', prop: 'operationTime' },
          { label: '操作类型', prop: 'operationTypeDesc' },
          // { label: '包装箱号', prop: 'packageCode', width: 120 },
          // { label: 'TCO LOT', prop: 'tcoLot', width: 100 },
          { label: '操作人', prop: 'operationUsername' }
        ]
      }
    },
    methods: {
      exportDataAnalyse(list) {
        console.log('list', list)
      }
    }
  }
</script>

<style scoped></style>
