<!--  非扫码报工 -->
<template>
  <div>
    <curd-page
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :tableTitle="tableTitle"
      export-identifier="nonScanReportExport"
      export-file-name="非扫码报工数据"
    ></curd-page>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/nonScanList'
  export default {
    name: 'NonScanList',
    data() {
      return {
        tableTitle: '报工明细',
        pageQueryFunction: pageQuery,
        queryFormData: {
          orderId: '',
          materialProductionCode: '',
          reportUser: '',
          reportTimeInterval: [],
          gaugeCode: ''
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'orderId', placeholder: '订单编号' },
          {
            itemType: 'input',
            prop: 'materialProductionCode',
            placeholder: '物料编号'
          },
          {
            itemType: 'input',
            prop: 'reportUser',
            placeholder: '报工人'
          },
          {
            itemType: 'datePicker',
            prop: 'reportTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            span: 2
          },
          {
            itemType: 'input',
            prop: 'gaugeCode',
            placeholder: '治具'
          }
        ],
        tableColumns: [
          { label: '订单编号', prop: 'orderId' },
          { label: '物料编号', prop: 'materialProductionCode' },
          { label: '订单数量', prop: 'plannedQuantity' },
          { label: '工序名称', prop: 'workProcedureName' },
          { label: '报工良品数量', prop: 'okNum', width: 110 },
          { label: '报工NG数量', prop: 'ngNum', width: 100 },
          { label: '治具1', prop: 'gaugeCode1', width: 90 },
          { label: '治具2', prop: 'gaugeCode2', width: 90 },
          { label: '治具3', prop: 'gaugeCode3', width: 90 },
          { label: '治具4', prop: 'gaugeCode4', width: 90 },
          { label: '治具5', prop: 'gaugeCode5', width: 90 },
          { label: '治具6', prop: 'gaugeCode6', width: 90 },
          { label: '治具7', prop: 'gaugeCode7', width: 90 },
          { label: '治具8', prop: 'gaugeCode8', width: 90 },
          { label: '治具9', prop: 'gaugeCode9', width: 90 },
          { label: '治具10', prop: 'gaugeCode10', width: 90 },
          { label: '治具11', prop: 'gaugeCode11', width: 90 },
          { label: '治具12', prop: 'gaugeCode12', width: 90 },
          { label: '报工时间', prop: 'reportTime' },
          { label: '报工人', prop: 'reportUserName' }
        ]
      }
    }
  }
</script>

<style scoped>
  .el_col_import {
    margin-left: 10px;
  }
</style>
