<template>
  <div>
    <curd-page
      ref="curdPage"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="queryFunction"
      :show-operation="false"
      :table-columns="tableColumns"
      export-identifier="stationYieldWarningExport"
      export-file-name="工站良率统计"
    ></curd-page>
  </div>
</template>

<script>
  import { gaugeYieldPageQuery } from '@/api/workYied'

  export default {
    name: 'LaserYieldWarning',
    data() {
      return {
        queryFunction: gaugeYieldPageQuery,
        queryFormData: {
          stationName: '',
          statisticsTimeInterval: []
        },
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '报工工站', prop: 'stationName' },
          { label: '统计时间', prop: 'statisticsTime' },
          {
            label: '良品数',
            prop: 'currentOkCount'
          },
          {
            label: '不良数',
            prop: 'currentNgCount'
          },
          {
            label: '不良率（%）',
            prop: 'currentYield',
            formatter: (row) => row.defectRate + '%'
          }
        ]
      }
    },
    computed: {
      queryFormConfig() {
        return [
          { itemType: 'input', prop: 'stationName', placeholder: '报工工站' },
          {
            itemType: 'datePicker',
            prop: 'statisticsTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ]
      }
    },

    mounted() {},
    methods: {}
  }
</script>

<style scoped></style>
