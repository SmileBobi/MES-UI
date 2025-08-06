<template>
  <div>
    <curd-page
      :table-columns="tableColumns"
      :show-operation="false"
      export-identifier="BlisterBoxReportExport"
      export-file-name="吸塑盒电阻报工数据"
      :query-function="pageQuery"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
    >
      <template #more-actions>
        <el-col :span="2" class="el_col_import">
          <custom-upload
            identifier="BlisterBoxReportImport"
            template-file-name="吸塑盒电阻报工模板文件"
          >
            <el-button>导入</el-button>
          </custom-upload>
        </el-col>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/report/blisterBox'
  export default {
    name: 'LaserReportList',
    data() {
      return {
        pageQuery: pageQuery,
        queryFormData: {
          rawMaterialBatch: '',
          equipmentName: '',
          operationUserName: '',
          result: '',
          operationTimeInterval: []
        },
        tableColumns: [
          { label: '单据编号', prop: 'reportId', width: '180px' },
          { label: '原材料批次', prop: 'rawMaterialBatch' },
          { label: '产线', prop: 'productionLineName' },
          { label: '设备', prop: 'equipmentName' },
          { label: '结果', prop: 'result', enumType: 'OK_NG' },
          { label: '电阻值下线', prop: 'resistanceUpperLimit' },
          { label: '电阻值上限', prop: 'resistanceLowerLimit' },
          { label: '电阻阻值', prop: 'resistance' },
          { label: '报工时间', prop: 'createTime' },
          { label: '负责人', prop: 'operationUserName' }
        ]
      }
    },
    computed: {
      queryFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'rawMaterialBatch',
            placeholder: '原材料批次'
          },
          { itemType: 'input', prop: 'equipmentName', placeholder: '设备' },
          {
            itemType: 'input',
            prop: 'operationUserName',
            placeholder: '负责人'
          },
          {
            itemType: 'select',
            prop: 'result',
            placeholder: '结果',
            enum: 'OK_NG'
          },
          {
            itemType: 'datePicker',
            prop: 'operationTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '报工开始时间',
            endPlaceholder: '报工结束时间'
          }
        ]
      }
    },
    created() {
      let start = this.dayjs().subtract(7, 'day').format('YYYY-MM-DD HH:mm:ss')
      let end = this.dayjs().format('YYYY-MM-DD HH:mm:ss')
      this.queryFormData.operationTimeInterval = [start, end]
    }
  }
</script>

<style scoped>
  .el_col_import {
    margin-left: 10px;
  }
</style>
