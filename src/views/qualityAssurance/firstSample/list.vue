<template>
  <div>
    <curd-page
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :show-operation="false"
      export-identifier="FirstSampleReportExport"
      export-file-name="首样报工数据"
    ></curd-page>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/qualityAssurance/firstSample'
  export default {
    data() {
      return {
        pageQueryFunction: pageQuery,
        queryFormData: {
          materialCode: '',
          orderId: '',
          workProcedureName: '',
          createTime: '',
          verifier: '',
          result: '',
          finalResult: '',
          createUserName: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'materialCode', placeholder: '场内料号' },
          { itemType: 'input', prop: 'orderId', placeholder: '工单号' },
          {
            itemType: 'input',
            prop: 'workProcedureName',
            placeholder: '工站名称'
          },
          {
            itemType: 'datePicker',
            prop: 'createTime',
            type: 'date',
            valueFormat: 'yyyy-MM-dd',
            placeholder: '检验日期'
          },
          { itemType: 'input', prop: 'verifier', placeholder: '检验员' },
          {
            itemType: 'select',
            prop: 'result',
            placeholder: '判定',
            enum: 'OK_NG'
          },
          {
            itemType: 'select',
            prop: 'finalResult',
            placeholder: '最终判定',
            enum: 'OK_NG'
          },
          {
            itemType: 'input',
            prop: 'createUserName',
            placeholder: '操作人'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ],
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '厂内料号', prop: 'materialCode' },
          { label: '工单号', prop: 'orderId' },
          { label: '工站名称', prop: 'workProcedureName' },
          { label: '模穴数', prop: 'modHoleNum' },
          { label: '机台号', prop: 'machineCode' },
          { label: '样品数', prop: 'sampleNum' },
          { label: '材料', prop: 'machineCode' },
          { label: '检验员', prop: 'verifier' },
          { label: '检验项目', prop: 'inspectName' },
          { label: '规格（mm）', prop: 'norms', width: '100' },
          { label: '方法/仪器', prop: 'method' },
          { label: '实测数值1', prop: 'testData1', width: '90' },
          { label: '实测数值2', prop: 'testData2', width: '90' },
          { label: '实测数值3', prop: 'testData3', width: '90' },
          { label: '实测数值4', prop: 'testData4', width: '90' },
          { label: '实测数值5', prop: 'testData5', width: '90' },
          { label: '判定', prop: 'result', enumType: 'OK_NG' },
          {
            label: '最终判定',
            prop: 'finalResult',
            enumType: 'OK_NG'
          },
          { label: '样品图片', prop: 'fileAddress', type: 'button' },
          { label: '操作人', prop: 'createUserName' },
          { label: '检验日期', prop: 'createTime' }
        ]
      }
    },
    computed: {},
    mounted() {},
    methods: {}
  }
</script>

<style>
  .messageBox .el-message-box__content {
    border-top: 1px solid #ebeef5;
    border-bottom: 1px solid #ebeef5;
    height: 50px;
  }
  .el-message-box__message p {
    line-height: 50px;
  }
  .messageBox .el-message-box__btns {
    padding: 20px 15px 0;
  }
</style>
