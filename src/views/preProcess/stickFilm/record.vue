<template>
  <div>
    <curd-page
      ref="pageRef"
      :table-columns="tableColumns"
      :query-function="pageQueryFunction"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      @operationChange="operationChange"
      curdFormLabelWidth="120px"
      dialogWidth="850px"
      export-identifier="FilmApplicationExport"
      export-file-name="贴膜数据"
    >
      <template #more-actions></template>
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
  import { pageQuery } from '@/api/preProcess/stickFilm'
  import Repair from '@/components/Printer/repair'

  export default {
    name: 'feeding',
    components: { Repair },
    data() {
      return {
        printTitle: '贴膜',
        printNum: 1,
        operation: '',
        pageQueryFunction: pageQuery,
        queryFormData: {
          orderId: '',
          equipmentId: '',
          materialCode: '',
          gaugeCode: '',
          cuLabel: '',
          piPositiveLabel: '',
          piNegativeLabel: '',
          turnoverLabel: '',
          createTimeInterval: [],
          createNickname: ''
        },

        tableColumns: [
          { label: '序号', type: 'index', width: '50' },
          { label: '订单编码', prop: 'orderId' },
          { label: '物料编码', prop: 'materialCode' },
          { label: '设备编号', prop: 'equipmentId' },
          { label: '产线', prop: 'productionLine' },
          { label: '模/治具编码', prop: 'gaugeCode', width: 120 },
          { label: '班次', prop: 'classes' },
          { label: 'Cu标签', prop: 'cuLabel' },
          { label: 'Pi正膜标签', prop: 'piPositiveLabel', width: 120 },
          { label: 'Pi反膜标签', prop: 'piNegativeLabel', width: 120 },
          { label: '周转标签', prop: 'turnoverLabel' },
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
          { itemType: 'input', prop: 'cuLabel', placeholder: 'Cu标签' },
          {
            itemType: 'input',
            prop: 'piPositiveLabel',
            placeholder: 'Pi正膜标签'
          },
          {
            itemType: 'input',
            prop: 'piNegativeLabel',
            placeholder: 'Pi反膜标签'
          },
          {
            itemType: 'input',
            prop: 'turnoverLabel',
            placeholder: '周转标签'
          },
          {
            itemType: 'input',
            prop: 'createNickname',
            placeholder: '操作人'
          },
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
        return 'cu'
      }
    },
    mounted() {},
    methods: {
      operationChange(operation) {
        this.operation = operation
        console.log('operation:', operation)
      }
    }
  }
</script>

<style scoped></style>
