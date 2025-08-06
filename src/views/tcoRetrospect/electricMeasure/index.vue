<!--   -->
<template>
  <div>
    <curd-page
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      curdFormLabelWidth="100px"
      operation-width="150px"
      export-identifier="TcoElectricalMeasurementImport"
      export-file-name="TCO电测列表数据"
      :show-operation="false"
    ></curd-page>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/tcoRetrospect/electricMeasure/electricMeasure'
  export default {
    data() {
      return {
        pageQueryFunction: pageQuery,
        queryFormData: {
          equipmentId: '',
          equipmentName: '',
          machineTypeName: '',
          classes: '',
          result: '',
          createNickname: '',
          warningTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'equipmentId', placeholder: '设备编号' },
          { itemType: 'input', prop: 'equipmentName', placeholder: '设备名称' },
          {
            itemType: 'input',
            prop: 'productionLineName',
            placeholder: '所属产线'
          },
          {
            itemType: 'input',
            prop: 'machineTypeName',
            placeholder: '所属机种'
          },
          {
            itemType: 'select',
            prop: 'classes',
            enum: 'CLASSES_TYPE',
            placeholder: '班别'
          },
          {
            itemType: 'select',
            prop: 'result',
            enum: 'OK_NG',
            placeholder: '结果'
          },
          { itemType: 'input', prop: 'createNickname', placeholder: '操作人' },
          {
            itemType: 'datePicker',
            prop: 'warningTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            span: 1
          }
        ],
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '设备编号', prop: 'equipmentId' },
          { label: '设备名称', prop: 'equipmentName' },
          { label: '所属产线', prop: 'productionLineName' },
          { label: '所属机种', prop: 'machineTypeName' },
          { label: '班别', prop: 'classes' },
          { label: '电阻值上限', prop: 'resistanceUpperLimit' },
          { label: '电阻值', prop: 'resistanceValue' },
          { label: '电阻值下限', prop: 'resistanceLowerLimit' },
          { label: '结果', prop: 'result', enumType: 'OK_NG' },
          { label: '操作人', prop: 'createUser' },
          { label: '记录创建时间', prop: 'createTime' }
        ]
      }
    },
    computed: {},
    mounted() {},
    methods: {}
  }
</script>

<style>
  .messageBox .el-message-box__content {
    border-top: 1px solid #ebeef5;
    border-bottom: 1px solid #ebeef5;
    height: 50px;
  }
  .el-message-box__message p {
    line-height: 50px;
  }
  .messageBox .el-message-box__btns {
    padding: 20px 15px 0;
  }
</style>
