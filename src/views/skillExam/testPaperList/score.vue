<template>
  <div>
    <curd-page
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :headerAction="false"
      ref="curdPage"
    >
      <template #more-operations="scope">
        <el-button @click="optionFun(scope.row)">查看试卷</el-button>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/testPaperList/score'

  export default {
    data() {
      return {
        pageQueryFunction: pageQuery,
        queryFormData: {
          userName: '',
          paperName: '',
          phone: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          {
            itemType: 'input',
            prop: 'userName',
            placeholder: '员工姓名'
          },
          {
            itemType: 'input',
            prop: 'phone',
            placeholder: '员工手机号'
          },
          { itemType: 'input', prop: 'paperName', placeholder: '试卷名称' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '考试开始时间',
            endPlaceholder: '考试结束时间'
          }
        ],
        tableColumns: [
          { label: '员工姓名', prop: 'userName' },
          { label: '员工手机号', prop: 'phone' },
          { label: '试卷编码', prop: 'paperId' },
          { label: '试卷名称', prop: 'paperName' },
          { label: '得分', prop: 'score' },
          { label: '考试时间', prop: 'examTime' }
        ]
      }
    },
    computed: {},

    methods: {
      optionFun(row) {
        this.$router.push({
          path: 'testPaperPreview', //跳转路径
          query: {
            type: '2',
            data: JSON.stringify(row)
          }
        })
      }
    }
  }
</script>

<style scoped>
  .el_col_import {
    margin-left: -68px;
  }
</style>
