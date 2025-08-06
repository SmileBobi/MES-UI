<template>
  <div>
    <curd-page
      ref="pageRef"
      :table-columns="tableColumns"
      :query-function="pageQueryFunction"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :show-operation="false"
      export-identifier="HotPressingExport"
      export-file-name="热压数据"
    ></curd-page>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/preProcess/hotPressure'
  export default {
    data() {
      return {
        pageQueryFunction: pageQuery,
        queryFormData: {
          productionLine: '',
          materialCode: '',
          finishedProductMaterialCode: '',
          equipmentId: '',
          gaugeCode: '',
          createNickname: '',
          createTimeInterval: []
        },

        tableColumns: [
          { label: '序号', type: 'index', width: '50' },
          { label: '订单编码', prop: 'orderId' },
          { label: '物料编码', prop: 'materialCode' },
          { label: '设备编号', prop: 'equipmentId' },
          { label: '产线', prop: 'productionLine' },
          { label: '模/治具编码', prop: 'gaugeCode', width: 120 },
          { label: '班次', prop: 'classes' },
          { label: '贴膜周转标签', prop: 'filmApplicationLabel', width: 120 },
          { label: '周转数量', prop: 'turnoverQuantity' },
          { label: '使用数量', prop: 'useCount' },
          { label: '操作人', prop: 'createUser' },
          { label: '操作时间', prop: 'createTime' }
        ]
      }
    },
    computed: {
      queryFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'productionLine',
            placeholder: '订单编码'
          },
          {
            itemType: 'input',
            prop: 'equipmentId',
            placeholder: '设备编号'
          },
          {
            itemType: 'input',
            prop: 'materialCode',
            placeholder: '物料编码'
          },
          {
            itemType: 'input',
            prop: 'gaugeCode',
            placeholder: '模/治具编码'
          },
          {
            itemType: 'input',
            prop: 'finishedProductMaterialCode',
            placeholder: '贴膜周转标签'
          },
          { itemType: 'input', prop: 'createNickname', placeholder: '操作人' },

          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '操作开始时间',
            endPlaceholder: '操作结束时间'
          }
        ]
      }
    },
    mounted() {},
    methods: {}
  }
</script>

<style scoped></style>
