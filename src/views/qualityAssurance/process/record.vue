<template>
  <div>
    <curd-page
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :show-operation="false"
      export-identifier="ProcessConditionControlExport"
      export-file-name="制程条件管制数据"
    ></curd-page>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/qualityAssurance/processRecord'
  export default {
    data() {
      return {
        pageQueryFunction: pageQuery,
        queryFormData: {
          materialCode: '',
          orderId: '',
          workProcedureName: '',
          checkTime: '',
          verifier: '',
          result: '',
          finalResult: '',
          createNickname: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'materialCode', placeholder: '厂内料号' },
          { itemType: 'input', prop: 'orderId', placeholder: '工单号' },
          {
            itemType: 'input',
            prop: 'workProcedureName',
            placeholder: '管制内容'
          },
          {
            itemType: 'datePicker',
            prop: 'checkTime',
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
            prop: 'createNickname',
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
          { label: '管制内容', prop: 'workProcedureName' },
          { label: '站别', prop: 'stationType' },
          { label: '检验员', prop: 'verifier' },
          { label: '规格说明', prop: 'description' },
          { label: '规格（mm）', prop: 'specificationValue', width: 100 },
          { label: '公差（mm）', prop: 'tolerance', width: 100 },
          { label: '实测数值1', prop: 'testData1', width: 100 },
          { label: '实测数值2', prop: 'testData2', width: 100 },
          { label: '判定', prop: 'result', enumType: 'OK_NG' },
          { label: '最终判定', prop: 'finalResult', enumType: 'OK_NG' },
          { label: '操作人', prop: 'createUserName' },
          { label: '检验日期', prop: 'checkTime' }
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
