<template>
  <div>
    <curd-page
      ref="curdPage"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="queryFunction"
      :show-operation="false"
      :table-columns="tableColumns"
    ></curd-page>
  </div>
</template>

<script>
  import { gaugeMaintenanceWarningPageQuery } from '@/api/warning'

  export default {
    name: 'LaserYieldWarning',
    data() {
      return {
        equipmentList: [],
        queryFunction: gaugeMaintenanceWarningPageQuery,
        queryFormData: {
          gaugeCode: '',
          gaugeName: '',
          warningTimeInterval: []
        },
        tableColumns: [
          { label: '治具编码', prop: 'gaugeCode' },
          { label: '治具名称', prop: 'gaugeName' },
          { label: '状态', prop: 'statusDesc' },
          {
            label: '开始维修时间',
            prop: 'maintenanceStartTime'
          },
          {
            label: '超时时长/h',
            prop: 'timeoutDuration'
          },
          { label: '预警时间', prop: 'warningTime' }
        ]
      }
    },
    computed: {
      queryFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'gaugeCode',
            placeholder: '治具编码'
          },
          { itemType: 'input', prop: 'gaugeName', placeholder: '治具名称' },
          {
            itemType: 'datePicker',
            prop: 'warningTimeInterval',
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
