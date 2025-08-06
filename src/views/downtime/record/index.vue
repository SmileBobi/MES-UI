<template>
  <div>
    <curd-page
      ref="pageRef"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :show-operation="false"
    ></curd-page>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/downtime/record'
  export default {
    name: 'Factory',
    data() {
      return {
        pageQueryFunction: pageQuery,
        queryFormData: {
          deviceId: '',
          machineType: '',
          code: '',
          alarmTimeInterval: '',
          origin: '',
          description: ''
        },
        queryFormConfig: [
          {
            itemType: 'select',
            prop: 'origin',
            placeholder: '宕机来源',
            enum: 'DOWNTIME_STATUS'
          },
          {
            itemType: 'input',
            prop: 'deviceId',
            placeholder: '设备编码'
          },
          { itemType: 'input', prop: 'machineType', placeholder: '机种' },
          { itemType: 'input', prop: 'code', placeholder: '宕机编码' },
          {
            itemType: 'datePicker',
            prop: 'alarmTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '发起开始时间',
            endPlaceholder: '结束时间'
          },
          {
            itemType: 'input',
            prop: 'description',
            placeholder: '宕机注释'
          }
        ],
        tableColumns: [
          { label: '设备编码', prop: 'deviceId' },
          { label: '产线', prop: 'productLine' },
          { label: '机种', prop: 'machineType' },
          { label: '宕机编码', prop: 'code' },
          { label: '宕机注释', prop: 'description' },
          { label: '发起时间', prop: 'alarmTime' }
        ]
      }
    },
    methods: {}
  }
</script>

<style scoped></style>
