<template>
  <div>
    <curd-page
      :table-columns="tableColumns"
      :show-operation="false"
      export-identifier="laserWeldReportExport"
      export-file-name="激光焊接报工数据"
      :query-function="pageQuery"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
    >
      <template #more-actions>
        <el-col :span="2" class="el_col_import">
          <custom-upload
            identifier="LaserReportImport"
            template-file-name="激光焊接报工模板文件"
            v-permissions="'LaserWeldImport'"
          >
            <el-button>导入</el-button>
          </custom-upload>
        </el-col>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { allMachineType } from '@/api/machineType'
  import { pageQuery } from '@/api/esReport'
  import { allProductionLine } from '@/api/productionLine'

  export default {
    name: 'LaserReportList',
    data() {
      return {
        pageQuery: pageQuery,
        machineTypeList: [],
        productionLineList: [],
        queryFormData: {
          reportId: '',
          orderId: '',
          reportType: '1005',
          materialProductionCode: '',
          machineTypeId: '',
          result: '',
          operationTimeInterval: [],
          createNickname: '',
          materialCode: '',
          productionLineId: '',
          equipmentId: ''
        },
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '单据编码', prop: 'reportId', width: '180px' },
          { label: '订单编码', prop: 'orderId' },
          { label: '料号', prop: 'materialCode' },
          { label: '产线', prop: 'productionLineName' },
          { label: '机种', prop: 'machineTypeName' },
          { label: '设备', prop: 'equipmentName' },
          { label: '设备ID', prop: 'equipmentId' },
          { label: '序列号', prop: 'materialProductionCode', width: '180px' },
          { label: '冶具编号', prop: 'extraInfo', width: '180px' },
          { label: '结果', prop: 'result', enumType: 'OK_NG' },
          { label: '报工时间', prop: 'operationTime' },
          { label: '负责人', prop: 'operationUsername' }
        ]
      }
    },
    computed: {
      queryFormConfig() {
        return [
          { itemType: 'input', prop: 'reportId', placeholder: '单据编码' },
          { itemType: 'input', prop: 'orderId', placeholder: '订单编码' },
          {
            itemType: 'input',
            prop: 'materialProductionCode',
            placeholder: '序列号'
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
          },
          {
            itemType: 'select',
            prop: 'productionLineId',
            options: this.productionLineList,
            placeholder: '产线'
          },
          {
            itemType: 'select',
            prop: 'machineTypeId',
            placeholder: '机种',
            options: this.machineTypeList,
            optionLabel: 'name',
            optionValue: 'machineTypeId'
          },
          { itemType: 'input', prop: 'equipmentId', placeholder: '设备ID' },
          { itemType: 'input', prop: 'materialCode', placeholder: '料号' },
          {
            itemType: 'input',
            prop: 'createNickname',
            placeholder: '负责人'
          }
        ]
      }
    },
    created() {
      let start = this.dayjs().subtract(7, 'day').format('YYYY-MM-DD HH:mm:ss')
      let end = this.dayjs().format('YYYY-MM-DD HH:mm:ss')
      this.queryFormData.operationTimeInterval = [start, end]
    },
    mounted() {
      allMachineType().then((res) => {
        if (res.data) {
          this.machineTypeList = res.data
        }
      })
      allProductionLine().then((res) => {
        this.productionLineList = res.data.map((item) => {
          return {
            label: item.name,
            value: item.productionLineId
          }
        })
      })
    }
  }
</script>

<style scoped>
  .el_col_import {
    margin-left: 10px;
  }
</style>
