<!--   -->
<template>
  <div>
    <curd-page
      ref="curdPage"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :showOperation="false"
    ></curd-page>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/repotrRecord'
  export default {
    data() {
      return {
        pageQueryFunction: pageQuery,
        queryFormData: {
          gaugeCode: '',
          gaugeName: '',
          category: '',
          createUserName: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'gaugeCode', placeholder: '治具编码' },
          { itemType: 'input', prop: 'gaugeName', placeholder: '治具名称' },
          {
            itemType: 'select',
            prop: 'category',
            placeholder: '模治具类别',
            enum: 'GAUGE_CATEGORY'
          },
          { itemType: 'input', prop: 'createUserName', placeholder: '报工人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            span: 1
          }
        ],
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '模治具类型', prop: 'categoryDesc' },
          { label: '治具编码', prop: 'gaugeCode' },
          { label: '治具名称', prop: 'gaugeName' },
          { label: '报工次数', prop: 'reportCount' },
          { label: '总使用次数', prop: 'useCount' },
          { label: '报工时间', prop: 'createTime' },
          { label: '报工人', prop: 'createUserName' }
        ]
      }
    },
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
