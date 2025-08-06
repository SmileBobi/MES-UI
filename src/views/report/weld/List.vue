<template>
  <div>
    <curd-page
      :table-columns="tableColumns"
      :show-operation="false"
      export-identifier="weldReportExport"
      export-file-name="焊接报工数据"
      :query-function="pageQuery"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
    >
      <template #more-actions>
        <el-col :span="2" class="el_col_import">
          <custom-upload
            identifier="WeldReportImport"
            template-file-name="焊接报工模板文件"
            v-permissions="'WeldImport'"
          >
            <el-button>导入</el-button>
          </custom-upload>
        </el-col>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/esReport'
  import { allProductionLine } from '@/api/productionLine'

  export default {
    name: 'PackageReportList',
    data() {
      return {
        pageQuery: pageQuery,
        queryFormData: {
          orderId: '',
          reportType: '1001',
          materialProductionCode: '',
          result: '',
          operationTimeInterval: [],
          createNickname: '',
          equipmentId: '',
          materialCode: '',
          tcoLot: '',
          extraInfo: '',
          productionLineId: ''
        },
        productionLineList: [],
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '单据编码', prop: 'reportId', width: '180px' },
          { label: '订单编码', prop: 'orderId' },
          {
            label: '产品序列号',
            prop: 'materialProductionCode',
            width: '180px'
          },
          { label: '模具编号', prop: 'extraInfo', width: '180px' },
          { label: '料号', prop: 'materialCode' },
          { label: '产线', prop: 'productionLineName' },
          { label: '设备', prop: 'equipmentName' },
          { label: '设备ID', prop: 'equipmentId' },
          { label: 'TCO LOT1', prop: 'tcoLot1', width: '100px' },
          { label: 'TCO LOT2', prop: 'tcoLot2', width: '100px' },
          { label: 'TCO LOT3', prop: 'tcoLot3', width: '100px' },
          { label: 'Cu1', prop: 'cu1' },
          { label: 'Cu2', prop: 'cu2' },
          { label: 'Cu3', prop: 'cu3' },
          { label: 'Cu4', prop: 'cu4' },
          { label: 'Cu5', prop: 'cu5' },
          { label: 'Cu6', prop: 'cu6' },
          { label: 'Cu7', prop: 'cu7' },
          { label: '结果', prop: 'result', enumType: 'OK_NG' },
          { label: '报工时间', prop: 'operationTime' },
          { label: '负责人', prop: 'operationUsername' }
        ]
      }
    },
    computed: {
      queryFormConfig() {
        return [
          { itemType: 'input', prop: 'orderId', placeholder: '订单编码' },
          {
            itemType: 'input',
            prop: 'materialProductionCode',
            placeholder: '序列号'
          },
          { itemType: 'input', prop: 'materialCode', placeholder: '料号' },
          {
            itemType: 'select',
            prop: 'productionLineId',
            options: this.productionLineList,
            placeholder: '产线'
          },
          {
            itemType: 'select',
            prop: 'result',
            placeholder: '结果',
            enum: 'OK_NG'
          },
          {
            itemType: 'input',
            prop: 'equipmentId',
            placeholder: '设备ID'
          },
          {
            itemType: 'input',
            prop: 'tcoLot',
            placeholder: 'TCO LOT'
          },

          {
            itemType: 'input',
            prop: 'extraInfo',
            placeholder: '治具编号'
          },

          {
            itemType: 'input',
            prop: 'createNickname',
            placeholder: '负责人'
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
      this.initSelect()
    },
    methods: {
      initSelect() {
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
  }
</script>

<style scoped>
  .el_col_import {
    margin-left: 10px;
  }
</style>
