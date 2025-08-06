<template>
  <div>
    <curd-page
      :table-columns="tableColumns"
      :query-function="pageQueryFunction"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :showOperation="false"
    ></curd-page>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/tcoRetrospect/factoryLabelPrint/factoryLabelPrint'

  export default {
    name: 'FactoryLabelPrintList',
    data() {
      return {
        materialCodeList: [],
        pageQueryFunction: pageQuery,
        queryFormData: {
          packageCode: '',
          factoryMaterialCode: '',
          createNickname: '',
          createTimeInterval: []
        },
        tableColumns: [
          { label: '序号', type: 'index', width: '50' },
          { label: '包装箱号', prop: 'packageCode', width: '200' },
          { label: '厂内料号', prop: 'factoryMaterialCode' },
          { label: '机种', prop: 'machineType' },
          { label: '数量', prop: 'count' },
          // {label: '设备编码', prop: 'equipmentId'},
          { label: 'DC', prop: 'dc' },
          { label: '线别', prop: 'productionLine' },
          { label: '班别', prop: 'classes' },
          { label: '日期', prop: 'printTime' },
          { label: '全检', prop: 'fullInspection' },
          { label: '目检', prop: 'visualInspection' },
          { label: 'GNG', prop: 'gng' },
          { label: '打印时间', prop: 'createTime', width: '150' },
          { label: '打印人', prop: 'createUser' }
        ]
      }
    },
    computed: {
      queryFormConfig() {
        return [
          { itemType: 'input', prop: 'packageCode', placeholder: '包装箱号' },
          {
            itemType: 'input',
            prop: 'factoryMaterialCode',
            placeholder: '厂内料号'
          },
          { itemType: 'input', prop: 'createNickname', placeholder: '打印人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '打印开始时间',
            endPlaceholder: '打印结束时间'
          }
        ]
      }
    },
    mounted() {
      //this.initSelect()
    },
    methods: {
      curdQuery() {
        this.$refs.pageRef.query(this.queryFormData)
      }
    }
  }
</script>

<style scoped></style>
