<!--  电阻报工 -->
<template>
  <div>
    <curd-page
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :headerAction="false"
      ref="curdPage"
      checkbox
      @onSelect="handleSelectionChange"
      :tableTitle="tableTitle"
      :details-form-config="detailsFormConfig"
      :details-form-column="2"
      dialog-width="900px"
      export-identifier="resistanceReportExport"
      export-file-name="电阻报工数据"
    >
      <template #more-actions>
        <el-col :span="2" class="el_col_import">
          <custom-upload
            identifier="ResistanceReportImport"
            template-file-name="电阻报工模板文件"
            v-permissions="'ResistanceImport'"
          >
            <el-button>导入</el-button>
          </custom-upload>
        </el-col>
      </template>
    </curd-page>
  </div>
</template>

<script>
  // import {pageQuery} from "@/api/resistance"
  import { pageQuery } from '@/api/esReport'
  import { allProductionLine } from '@/api/productionLine'

  export default {
    name: 'Resistance',
    data() {
      return {
        tableTitle: '报工明细',
        pageQueryFunction: pageQuery,
        productionLineList: [],
        queryFormData: {
          orderId: '',
          materialProductionCode: '',
          materialCode: '',
          result: '',
          reportType: '1003',
          operationTimeInterval: [],
          productionLineId: '',
          equipmentId: ''
        },
        tableColumns: [
          { label: '单据编号', prop: 'reportId' },
          { label: '订单编号', prop: 'orderId' },
          { label: '序列号', prop: 'materialProductionCode' },
          { label: '副序列号', prop: 'materialProductionCodeAuxiliary' },
          { label: '料号', prop: 'materialCode' },
          { label: '产线', prop: 'productionLineName' },
          { label: '设备', prop: 'equipmentName' },
          { label: '设备ID', prop: 'equipmentId' },
          { label: '结果', prop: 'result', enumType: 'OK_NG' },
          { label: '电阻一下限', prop: 'lowerLimit1', width: 100 },
          { label: '电阻一上限', prop: 'upperLimit1', width: 100 },
          { label: '电阻一阻值', prop: 'resistance1', width: 100 },
          { label: '电阻一差值', prop: 'difference1', width: 100 },
          { label: '电阻二下限', prop: 'lowerLimit2', width: 100 },
          { label: '电阻二上限', prop: 'upperLimit2', width: 100 },
          { label: '电阻二阻值', prop: 'resistance2', width: 100 },
          { label: '电阻二差值', prop: 'difference2', width: 100 },
          { label: '电阻三下限', prop: 'lowerLimit3', width: 100 },
          { label: '电阻三上限', prop: 'upperLimit3', width: 100 },
          { label: '电阻三阻值', prop: 'resistance3', width: 100 },
          { label: '电阻三差值', prop: 'difference3', width: 100 },
          { label: '电阻四下限', prop: 'lowerLimit4', width: 100 },
          { label: '电阻四上限', prop: 'upperLimit4', width: 100 },
          { label: '电阻四阻值', prop: 'resistance4', width: 100 },
          { label: '电阻四差值', prop: 'difference4', width: 100 },
          { label: '电阻五下限', prop: 'lowerLimit5', width: 100 },
          { label: '电阻五上限', prop: 'upperLimit5', width: 100 },
          { label: '电阻五阻值', prop: 'resistance5', width: 100 },
          { label: '电阻五差值', prop: 'difference5', width: 100 },
          { label: '电阻六下限', prop: 'lowerLimit6', width: 100 },
          { label: '电阻六上限', prop: 'upperLimit6', width: 100 },
          { label: '电阻六阻值', prop: 'resistance6', width: 100 },
          { label: '电阻六差值', prop: 'difference6', width: 100 },
          { label: '电阻七下限', prop: 'lowerLimit7', width: 100 },
          { label: '电阻七上限', prop: 'upperLimit7', width: 100 },
          { label: '电阻七阻值', prop: 'resistance7', width: 100 },
          { label: '电阻七差值', prop: 'difference7', width: 100 },
          { label: '电阻八下限', prop: 'lowerLimit8', width: 100 },
          { label: '电阻八上限', prop: 'upperLimit8', width: 100 },
          { label: '电阻八阻值', prop: 'resistance8', width: 100 },
          { label: '电阻八差值', prop: 'difference8', width: 100 },
          { label: '电阻九下限', prop: 'lowerLimit9', width: 100 },
          { label: '电阻九上限', prop: 'upperLimit9', width: 100 },
          { label: '电阻九阻值', prop: 'resistance9', width: 100 },
          { label: '电阻九差值', prop: 'difference9', width: 100 },
          { label: '解绑状态', prop: 'unbindSign', enumType: 'UNBIND_STATUS' },
          { label: '异常编码', prop: 'errorCode' },
          { label: '异常原因', prop: 'errorReason' },
          { label: '报工时间', prop: 'operationTime', width: 100 },
          { label: '负责人', prop: 'operationUsername', width: 100 }
        ],
        detailsFormConfig: [
          {
            itemType: 'input',
            disabled: true,
            label: '单据编号',
            prop: 'reportId'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '订单编号',
            prop: 'orderId'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '序列号',
            prop: 'materialProductionCode'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '副序列号',
            prop: 'materialProductionCodeAuxiliary'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '料号',
            prop: 'materialCode'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '产线',
            prop: 'productionLineName'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '设备',
            prop: 'equipmentName'
          },
          {
            itemType: 'select',
            disabled: true,
            label: '结果',
            prop: 'result',
            enum: 'REPORT_RESULT_STATUS'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻一下限',
            prop: 'lowerLimit1'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻一上限',
            prop: 'upperLimit1'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻一阻值',
            prop: 'resistance1'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻一差值',
            prop: 'difference1'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻二下限',
            prop: 'lowerLimit2'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻二上限',
            prop: 'upperLimit2'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻二阻值',
            prop: 'resistance2'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻二差值',
            prop: 'difference2'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻三下限',
            prop: 'lowerLimit3'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻三上限',
            prop: 'upperLimit3'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻三阻值',
            prop: 'resistance3'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻三差值',
            prop: 'difference3'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻四下限',
            prop: 'lowerLimit4'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻四上限',
            prop: 'upperLimit4'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻四阻值',
            prop: 'resistance4'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻四差值',
            prop: 'difference4'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻五下限',
            prop: 'lowerLimit5'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻五上限',
            prop: 'upperLimit5'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻五阻值',
            prop: 'resistance5'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻五差值',
            prop: 'difference5'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻六下限',
            prop: 'lowerLimit6'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻六上限',
            prop: 'upperLimit6'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻六阻值',
            prop: 'resistance6'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻六差值',
            prop: 'difference6'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻七下限',
            prop: 'lowerLimit7'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻七上限',
            prop: 'upperLimit7'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻七阻值',
            prop: 'resistance7'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻七差值',
            prop: 'difference7'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻八下限',
            prop: 'lowerLimit8'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻八上限',
            prop: 'upperLimit8'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻八阻值',
            prop: 'resistance8'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻八差值',
            prop: 'difference8'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻九下限',
            prop: 'lowerLimit9'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻九上限',
            prop: 'upperLimit9'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻九阻值',
            prop: 'resistance9'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '电阻九差值',
            prop: 'difference9'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '报工时间',
            prop: 'operationTime'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '负责人',
            prop: 'operationUsername'
          }
        ],
        selectedMaterial: [] //选中的数据
      }
    },
    computed: {
      queryFormConfig() {
        return [
          { itemType: 'input', prop: 'orderId', placeholder: '订单编号' },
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
            itemType: 'input',
            prop: 'equipmentId',
            placeholder: '设备ID'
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
      allProductionLine().then((res) => {
        this.productionLineList = res.data.map((item) => {
          return {
            label: item.name,
            value: item.productionLineId
          }
        })
      })
    },
    methods: {
      handleSelectionChange(val) {
        this.selectedMaterial = []
        this.selectedMaterial = val
      }
    }
  }
</script>

<style scoped>
  .el_col_import {
    margin-left: 10px;
  }
</style>
