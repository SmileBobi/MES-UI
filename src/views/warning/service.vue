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
  import { gaugeUpkeepWarningPageQuery } from '@/api/warning'

  export default {
    name: 'LaserYieldWarning',
    data() {
      return {
        equipmentList: [],
        queryFunction: gaugeUpkeepWarningPageQuery,
        queryFormData: {
          gaugeCode: '',
          gaugeName: '',
          category: '',
          status: '',
          warningTimeInterval: []
        },
        tableColumns: [
          { label: '治具编码', prop: 'gaugeCode' },
          { label: '治具名称', prop: 'gaugeName' },
          {
            label: '模治具类别',
            prop: 'category',
            enumType: 'GAUGE_CATEGORY'
          },
          { label: '状态', prop: 'statusDesc' },
          {
            label: '预警阈值（%）',
            prop: 'warningThreshold'
          },
          {
            label: '当前阈值（%）',
            prop: 'currentThreshold'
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
            itemType: 'select',
            prop: 'category',
            enum: 'GAUGE_CATEGORY',
            placeholder: '模治具类别'
          },
          {
            itemType: 'select',
            prop: 'status',
            placeholder: '状态',
            enum: 'WARNING_STATUS'
          },
          {
            itemType: 'datePicker',
            prop: 'warningTimeInterval',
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
