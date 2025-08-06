<template>
  <div>
    <curd-page
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :show-operation="false"
    ></curd-page>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/processRoute/manpower'
  export default {
    data() {
      return {
        pageQueryFunction: pageQuery,
        queryFormData: {
          materialCode: '',
          version: '',
          createUser: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'materialCode', placeholder: '物料编码' },
          { itemType: 'input', prop: 'version', placeholder: '工时版本' },

          {
            itemType: 'input',
            prop: 'createUser',
            placeholder: '计算人'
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
          { label: '工时版本', prop: 'version' },
          { label: '物料编码', prop: 'materialCode' },
          { label: '瓶颈工站', prop: 'workProcedureName' },
          { label: '总需求量', prop: 'demand' },
          { label: '标准总人力', prop: 'humanResources' },
          { label: '计算人', prop: 'createUser' },
          { label: '计算日期', prop: 'createTime' }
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
