<template>
  <div>
    <curd-page
      :table-columns="tableColumns"
      :show-operation="false"
      :query-function="pageQuery"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      export-identifier="printFactoryLabelExport"
      export-file-name="出货标签追溯数据"
    ></curd-page>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/reviewLabel'

  export default {
    name: 'PrintFactoryLabelList',
    data() {
      return {
        pageQuery: pageQuery,
        queryFormData: {
          customId: '',
          factoryCode: '',
          customCode: '',
          customMaterialCode: '',
          customBatchCode: '',
          createTimeInterval: '',
          createNickname: ''
        },

        tableColumns: [
          { label: '客户', prop: 'customId' },
          { label: '厂内料号', prop: 'materialCode' },
          { label: '厂内标签编码', prop: 'factoryCode' },
          { label: '客户标签编码', prop: 'customCode' },
          { label: '客户料号', prop: 'customMaterialCode' },
          { label: '客户批次号', prop: 'customBatchCode' },
          { label: '卷盘号', prop: 'reelCode' },
          { label: '发货数量', prop: 'shipmentQuantity' },
          { label: '扫描时间', prop: 'createTime' },
          { label: '扫描人', prop: 'createUser' }
        ]
      }
    },
    computed: {
      queryFormConfig() {
        return [
          { itemType: 'input', prop: 'customId', placeholder: '客户' },
          {
            itemType: 'input',
            prop: 'factoryCode',
            placeholder: '厂内标签编码'
          },
          {
            itemType: 'input',
            prop: 'customCode',
            placeholder: '客户标签编码'
          },
          {
            itemType: 'input',
            prop: 'customMaterialCode',
            placeholder: '客户料号'
          },
          {
            itemType: 'input',
            prop: 'customBatchCode',
            placeholder: '客户批次号'
          },
          { itemType: 'input', prop: 'createNickname', placeholder: '扫描人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '扫描开始时间',
            endPlaceholder: '扫描结束时间'
          }
        ]
      }
    },
    mounted() {},
    methods: {}
  }
</script>

<style scoped>
  .el_col_import {
    margin-left: 10px;
  }
</style>
