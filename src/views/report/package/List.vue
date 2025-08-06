<template>
  <div>
    <curd-page
      :table-columns="tableColumns"
      checkbox
      @onSelect="handleSelectionChange"
      export-identifier="packageReportExport"
      export-file-name="包装报工数据"
      :query-function="pageQuery"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
    >
      <template #more-actions>
        <printer
          v-permissions="'PackagePrinter'"
          :isEditPrintNum="true"
          :editPrintNumToDefalut="printNum"
          style="margin-left: 10px"
          :isShow="true"
          :print-data="printData"
          :print-disable="printDisable"
          :print-type="printType"
        />
        <el-col :span="2" class="el_col_import">
          <custom-upload
            identifier="PackageReportImport"
            template-file-name="包装报工模板文件"
            v-permissions="'PackageImport'"
          >
            <el-button>导入</el-button>
          </custom-upload>
        </el-col>
      </template>
      <template #more-operations="scope">
        <el-button @click.native.stop="showImgDialog(scope.row)">
          点位图
        </el-button>
      </template>
    </curd-page>
    <el-dialog
      title="选择客户"
      :visible.sync="batchDialogVisible"
      @close="batchResultClose()"
      width="35%"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <custom-form
        label-width="80px"
        ref="editPassRef"
        :column="1"
        :footer="false"
        :form-config="customFormConfig"
      >
        <template #customId>
          <filter-select
            v-model="customId"
            :options="customList"
            option-label="customId"
            option-value="customId"
            @change="customChange"
          ></filter-select>
        </template>
      </custom-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="batchResultClose()">取 消</el-button>
        <el-button type="primary" @click="onCustomId">确 定</el-button>
      </span>
    </el-dialog>
    <el-dialog
      title="点位图"
      width="400px"
      destroy-on-close
      append-to-body
      :visible.sync="imgDialogVisible"
    >
      <div>
        <el-image
          class="el-img"
          :src="extraInfo"
          fit="contain"
          :preview-src-list="srcList"
        />
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import { getFirstProductionByPackageCode } from '@/api/report/report'
  import { allProductionLine } from '@/api/productionLine'
  import { allMachineType } from '@/api/machineType'
  import Printer from '@/components/Printer'
  import dayjs from 'dayjs'
  import { getDetailByFactoryMaterialNumber } from '@/api/mesCustomMaterialComparison'
  import { pageQuery } from '@/api/esReport'
  import { detail } from '@/api/material/material'
  import FilterSelect from '@/components/FilterSelect'
  export default {
    name: 'PackageReportList',
    components: { Printer, FilterSelect },
    data() {
      return {
        printNum: 2,
        printDisable: true,
        imgDialogVisible: false,
        pageQuery: pageQuery,
        machineTypeList: [],
        productionLineList: [],
        extraInfo: '',
        srcList: [],
        queryFormData: {
          orderId: '',
          materialProductionCode: '',
          result: '',
          operationTimeInterval: [],
          equipmentId: '',
          packageCode: '',
          equipmentName: '',
          createNickname: '',
          reportType: '1004',
          machineTypeId: '',
          productionDateInterval: [],
          materialCode: '',
          productionLineId: ''
        },
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '单据编码', prop: 'reportId' },
          { label: '订单编码', prop: 'orderId' },
          { label: '序列号', prop: 'materialProductionCode' },
          { label: '料号', prop: 'materialCode' },
          { label: '产线', prop: 'productionLineName' },
          { label: '报工设备编码', prop: 'equipmentId' },
          { label: '设备名称', prop: 'equipmentName' },
          { label: '机种', prop: 'machineTypeName' },
          { label: '包装箱号', prop: 'packageCode', width: 120 },
          { label: '尾箱', prop: 'isTrunk', enumType: 'IS_TRUNK' },
          { label: '结果', prop: 'result', enumType: 'OK_NG' },
          { label: '产品日期', prop: 'productionDate' },
          { label: '报工时间', prop: 'operationTime' },
          { label: '解绑状态', prop: 'unbindSign', enumType: 'UNBIND_STATUS' },
          { label: '负责人', prop: 'operationUsername' }
        ],
        labelPrintData: {
          customId: '',
          factoryMaterialNumber: '',
          customMaterialNumber: '',
          today: '',
          quantity: '',
          packageNumber: ''
        },
        selectedMaterial: [], //选中的数据
        isProject: '',
        batchDialogVisible: false,
        customList: [],
        customId: ''
      }
    },
    computed: {
      printType() {
        if (this.isProject === '否') {
          return 'packageLabelNoProject'
        }
        return 'packageLabel'
      },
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
            itemType: 'input',
            prop: 'equipmentId',
            placeholder: '报工设备编码'
          },
          {
            itemType: 'select',
            prop: 'result',
            placeholder: '结果',
            enum: 'OK_NG'
          },
          // {
          //   itemType: 'select',
          //   prop: 'unbindSign',
          //   placeholder: '解绑状态',
          //   enum: 'UNBIND_STATUS'
          // },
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
            prop: 'machineTypeId',
            placeholder: '机种',
            options: this.machineTypeList,
            optionLabel: 'name',
            optionValue: 'machineTypeId'
          },
          {
            itemType: 'input',
            prop: 'createNickname',
            placeholder: '负责人'
          },
          {
            itemType: 'input',
            prop: 'packageCode',
            placeholder: '包装箱号'
          },
          {
            itemType: 'datePicker',
            prop: 'productionDateInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '产品日期开始时间',
            endPlaceholder: '产品日期结束时间'
          }
        ]
      },
      printData() {
        return {
          customId: this.labelPrintData.customId,
          materialCode: this.labelPrintData.materialCode,
          factoryMaterialNumber: this.labelPrintData.factoryMaterialNumber,
          customMaterialNumber: this.labelPrintData.customMaterialNumber,
          today: this.labelPrintData.today,
          quantity: this.labelPrintData.quantity,
          packageNumber: this.labelPrintData.packageNumber
        }
      },
      customFormConfig() {
        return [
          {
            itemType: 'select',
            prop: 'customId',
            label: '客户编码',
            hasSlot: true,
            disabled: false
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
    },
    methods: {
      showImgDialog(row) {
        this.srcList = []
        if (!row.extraInfo) {
          return this.$message.error('未查询到点位图')
        }
        this.imgDialogVisible = true
        this.extraInfo = row.extraInfo
        this.srcList.push(row.extraInfo)
      },
      handleSelectionChange(val) {
        this.selectedMaterial = val
        if (this.selectedMaterial.length == 1) {
          this.labelPrintData.factoryMaterialNumber = val[0].materialCode
          this.labelPrintData.packageNumber = val[0].packageCode
          this.printDisable = false
          let params = {
            customId: '',
            factoryMaterialNumber: val[0].materialCode
          }
          // 获取客户信息
          getDetailByFactoryMaterialNumber(params).then((res) => {
            if (res.data) {
              if (res.data.length > 1) {
                this.customList = res.data
                this.batchDialogVisible = true
              } else {
                this.labelPrintData.customId = res.data[0].customId
                this.labelPrintData.customMaterialNumber =
                  res.data[0].customMaterialNumber
              }
            }
          })
          let info = {
            packageCode: val[0].packageCode
          }
          // 获取产品的喷码日期以及包装箱数
          getFirstProductionByPackageCode(info).then((res) => {
            if (res.data) {
              if (res.data.currentReport) {
                this.labelPrintData.today = dayjs(
                  res.data.currentReport.createTime
                ).format('YYYY-MM-DD')
              }
              if (res.data.packageRecordsEntity) {
                this.labelPrintData.quantity =
                  res.data.packageRecordsEntity.accomplishQuantity
              }
            }
          })
          let data = {
            materialCode: val[0].materialCode
          }
          detail(data).then((res) => {
            this.isProject = res.data.isProject
          })
        } else if (this.selectedMaterial.length > 1) {
          this.$message.warning('请选择一条数据进行打印！')
          this.printDisable = true
        } else {
          this.printDisable = true
        }
      },
      batchResultClose() {
        this.batchDialogVisible = false
      },
      customChange() {
        this.customList.forEach((i) => {
          console.log(i)
          if (i.customId == this.customId) {
            this.labelPrintData.customId = i.customId
            this.labelPrintData.customMaterialNumber = i.customMaterialNumber
          }
        })
      },
      onCustomId() {
        if (!this.customId) {
          this.$message.warning('请选择客户编码！')
        } else {
          this.batchDialogVisible = false
        }
      }
    }
  }
</script>

<style scoped>
  .el_col_import {
    margin-left: 10px;
  }
</style>
