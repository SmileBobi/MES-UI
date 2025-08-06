<template>
  <div>
    <curd-page
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :show-operation="false"
      export-identifier="WeldReworkExport"
      export-file-name="焊接返工数据"
    ></curd-page>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/rework'

  export default {
    data() {
      return {
        pageQueryFunction: pageQuery,
        queryFormData: {
          materialCode: '',
          materialProductionCode: '',
          createUser: '',
          replaceDc: '',
          operationTimeInterval: ''
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'materialCode', placeholder: '物料编码' },
          {
            itemType: 'input',
            prop: 'materialProductionCode',
            placeholder: '产品序列号'
          },
          { itemType: 'input', prop: 'createUser', placeholder: '负责人' },
          { itemType: 'input', prop: 'replaceDc', placeholder: '替换DC' },
          {
            itemType: 'datePicker',
            prop: 'operationTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '报工开始时间',
            endPlaceholder: '报工结束时间'
          }
        ],
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '物料编码', prop: 'materialCode' },
          { label: '产品序列号', prop: 'materialProductionCode' },
          { label: '替换点位', prop: 'replaceDot' },
          { label: '替换DC', prop: 'replaceDc' },
          { label: '操作时间', prop: 'createTime' },
          { label: '操作人', prop: 'createUser' }
        ]
      }
    },
    mounted() {},
    methods: {}
  }
</script>

<style scoped></style>
