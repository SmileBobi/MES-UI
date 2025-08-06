<template>
  <div>
    <curd-page
      ref="scanCodePage"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :show-operation="false"
      export-identifier="PressFitReportExport"
      export-file-name="压合报工数据"
    >
      <template #more-actions>
        <el-col :span="2" class="el_col_import">
          <custom-upload
            identifier="PressFitReportImport"
            template-file-name="压合报工模板文件"
          >
            <el-button style="margin-left: 10px">导入</el-button>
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
    data() {
      return {
        machineTypeList: [],
        productionLineList: [],
        pageQueryFunction: pageQuery,
        queryFormData: {
          orderId: '',
          materialCode: '',
          materialProductionCode: '',
          createNickname: '',
          machineTypeId: '',
          operationTimeInterval: '',
          reportType: '1008',
          equipmentId: '',
          productionLineId: '',
          result: ''
        },

        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '订单编号', prop: 'orderId' },
          { label: '物料编码', prop: 'materialCode' },
          { label: '产线', prop: 'productionLineName' },
          { label: '机种', prop: 'machineTypeName' },
          { label: '设备', prop: 'equipmentName' },
          { label: '设备ID', prop: 'equipmentId' },
          { label: '产品序列号', prop: 'materialProductionCode' },
          { label: '结果', prop: 'result', enumType: 'OK_NG' },
          { label: '解绑状态', prop: 'unbindSign', enumType: 'UNBIND_STATUS' },
          { label: '报工时间', prop: 'operationTime' },
          { label: '负责人', prop: 'operationUsername' }
        ]
      }
    },
    computed: {
      queryFormConfig() {
        return [
          { itemType: 'input', prop: 'orderId', placeholder: '订单编号' },
          { itemType: 'input', prop: 'materialCode', placeholder: '物料编码' },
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
            itemType: 'input',
            prop: 'materialProductionCode',
            placeholder: '产品序列号'
          },
          {
            itemType: 'select',
            prop: 'result',
            placeholder: '结果',
            enum: 'OK_NG'
          },
          { itemType: 'input', prop: 'createNickname', placeholder: '负责人' },
          {
            itemType: 'select',
            prop: 'machineTypeId',
            placeholder: '机种',
            options: this.machineTypeList,
            optionLabel: 'name',
            optionValue: 'machineTypeId'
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
    },
    methods: {}
  }
</script>

<style scoped></style>
