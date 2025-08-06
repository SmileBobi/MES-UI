<template>
  <div>
    <curd-page
      ref="pageRef"
      :table-columns="tableColumns"
      :query-function="pageQueryFunction"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      export-identifier="appearanceCheckExport"
      export-file-name="冲外形数据"
    >
      <template #more-operations="scope">
        <Repair
          :print-type="printType"
          :isEditPrintNum="true"
          :editPrintNumToDefalut="printNum"
          :rowData="scope.row"
          :printTitle="printTitle"
        />
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/preProcess/shapeTest'
  import Repair from '@/components/Printer/repair'
  export default {
    components: { Repair },
    data() {
      return {
        printTitle: '冲外形检验',
        printNum: 1,
        pageQueryFunction: pageQuery,
        queryFormData: {
          productionLineId: '',
          equipmentId: '',
          orderId: '',
          gaugeCode: '',
          filmTurnoverLabel: '',
          createNickname: '',
          createTimeInterval: []
        },

        tableColumns: [
          { label: '序号', type: 'index', width: '50' },
          { label: '订单编码', prop: 'orderId' },
          { label: '物料编码', prop: 'materialCode' },
          { label: '设备编号', prop: 'equipmentId' },
          { label: '产线', prop: 'productionLineId' },
          { label: '模/治具编码', prop: 'gaugeCode', width: 120 },
          { label: '班次', prop: 'shift' },
          { label: '贴膜周转标签', prop: 'filmTurnoverLabel', width: 120 },
          { label: '周转标签', prop: 'turnoverLabel' },
          { label: '周转数量', prop: 'turnoverNum' },
          { label: '使用数量', prop: 'useNum' },
          { label: 'Cu', prop: 'cuName' },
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
            prop: 'orderId',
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
            prop: 'filmTurnoverLabel',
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
      },
      printType() {
        return 'shapeTest'
      }
    },
    mounted() {},
    methods: {}
  }
</script>

<style scoped></style>
