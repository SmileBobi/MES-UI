<template>
  <div>
    <curd-page
      ref="curdPage"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="queryFunction"
      :show-operation="false"
      :table-columns="tableColumns"
      export-identifier="WarningStatisticsExport"
      export-file-name="良率统计详情数据"
    ></curd-page>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/warning/statistics'

  export default {
    name: 'LaserYieldWarning',
    data() {
      return {
        queryFunction: pageQuery,
        queryFormData: {
          name: '',
          machineName: '',
          isWarning: '',
          createTimeInterval: []
        },
        tableColumns: [
          { label: '工序名称', prop: 'name' },
          { label: '机种名称', prop: 'machineName' },
          {
            label: '良率预警下限（%）',
            prop: 'lowLimit'
          },
          {
            label: '良率（%）',
            prop: 'warningValue'
          },
          { label: '良品数', prop: 'okNumber' },
          { label: '不良数', prop: 'ngNumber' },
          { label: '是否预警', prop: 'isWarning', enumType: 'IS_WARNING' },
          { label: '取值时间段', prop: 'valuePeriod' }
        ]
      }
    },
    created() {
      console.log(this.$route.query)
      if (this.$route.params.name) {
        this.queryFormData.name = this.$route.params.name
      }
      if (this.$route.query.startTime && this.$route.query.endTime) {
        this.queryFormData.createTimeInterval.push(this.$route.query.startTime)
        this.queryFormData.createTimeInterval.push(this.$route.query.endTime)
      }
      if (this.$route.query.isWarning) {
        this.queryFormData.isWarning = this.$route.query.isWarning
      }
    },
    computed: {
      queryFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'name',
            placeholder: '工序名称'
          },
          { itemType: 'input', prop: 'machineName', placeholder: '机种名称' },
          {
            itemType: 'select',
            prop: 'isWarning',
            placeholder: '是否预警',
            enum: 'IS_WARNING'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ]
      }
    },

    methods: {}
  }
</script>

<style scoped></style>
