<template>
  <div>
    <list-page
      :table-columns="tableColumns"
      :show-operation="false"
      export-file-name="前制程追溯数据"
      :export-data-analyse="exportDataAnalyse"
      :query-function="queryFunction"
      :query-form-rules="queryFormRules"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
    ></list-page>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/preProcess/dateBack'
  export default {
    data() {
      return {
        queryFunction: pageQuery,
        queryFormData: {
          materialProductionCode: ''
        },
        queryFormConfig: [
          {
            itemType: 'input',
            prop: 'materialProductionCode',
            placeholder: '产品序列号'
          }
        ],
        queryFormRules: {
          materialProductionCode: [
            { required: true, message: '序列号不能为空', trigger: 'blur' }
          ]
        },
        tableColumns: [
          { label: '产品序列号', prop: 'materialProductionCode', width: 120 },
          { label: '订单编号', prop: 'orderId' },
          { label: '物料编码', prop: 'materialCode' },
          { label: '设备编号', prop: 'equipmentId' },
          { label: '产线', prop: 'productionLineId' },
          { label: '模/治具编码', prop: 'gaugeCode', width: 120 },
          { label: '班次', prop: 'shift' },
          { label: '站别', prop: 'siteType' },
          { label: '周转标签', prop: 'turnoverLabel' },
          { label: '原料标签', prop: 'materialLabel' },
          { label: '原料批次', prop: 'rawMaterialBatch' },
          { label: 'Cu', prop: 'cuName' },
          { label: '操作人', prop: 'createUser' },
          { label: '操作时间', prop: 'createTime' }
        ]
      }
    },
    computed: {},
    mounted() {},
    methods: {
      exportDataAnalyse(list) {
        console.log('list', list)
      }
    }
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
