<template>
  <div>
    <curd-page
      ref="scanCodePage"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :show-operation="false"
      checkbox
      @onSelect="handleSelectionChange"
      export-identifier="scanCodeReportExport"
      export-file-name="扫码报工数据"
    >
      <template #more-actions>
        <printer
          :isEditPrintNum="true"
          :editPrintNumToDefalut="printNum"
          :isShow="true"
          style="margin-left: 10px"
          :print-data="printData"
          :print-disable="printDisable"
          :print-type="printType"
        />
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
  </div>
</template>

<script>
  import { pageQuery } from '@/api/scanCode'
  import Printer from '@/components/Printer'
  import { getDetailByFactoryMaterialNumber } from '@/api/mesCustomMaterialComparison'
  import { detail } from '@/api/material/material'
  import FilterSelect from '@/components/FilterSelect'
  import dayjs from 'dayjs'

  export default {
    components: { Printer, FilterSelect },
    data() {
      return {
        printNum: 2,
        pageQueryFunction: pageQuery,
        queryFormData: {
          materialCode: '',
          materialProductionCode: '',
          createUser: '',
          packageCode: '',
          operationTimeInterval: ''
        },
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '物料编码', prop: 'materialCode' },
          { label: '物料名称', prop: 'materialName' },
          { label: '产品序列号', prop: 'materialProductionCode' },
          { label: '箱号', prop: 'packageCode' },
          { label: '满箱数', prop: 'packageCapacity' },
          { label: '客户', prop: 'customId' },
          { label: '包装时间', prop: 'packageTime' },
          { label: '报工时间', prop: 'createTime' },
          { label: '负责人', prop: 'createUser' }
        ],
        labelPrintData: {
          customId: '',
          factoryMaterialNumber: '',
          customMaterialNumber: '',
          today: '',
          quantity: '',
          packageNumber: ''
        },
        printDisable: true,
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
          { itemType: 'input', prop: 'materialCode', placeholder: '物料编码' },
          {
            itemType: 'input',
            prop: 'materialProductionCode',
            placeholder: '产品序列号'
          },
          { itemType: 'input', prop: 'createUser', placeholder: '负责人' },
          { itemType: 'input', prop: 'packageCode', placeholder: '箱号' },
          {
            itemType: 'datePicker',
            prop: 'operationTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '报工开始时间',
            endPlaceholder: '报工结束时间'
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
    mounted() {},
    methods: {
      handleSelectionChange(val) {
        console.log(val)
        this.selectedMaterial = val
        if (this.selectedMaterial.length == 1) {
          this.labelPrintData.factoryMaterialNumber = val[0].materialCode
          this.labelPrintData.packageNumber = val[0].packageCode
          this.labelPrintData.today = dayjs(val[0].packageTime).format(
            'YYYY-MM-DD'
          )

          this.labelPrintData.quantity = val[0].packageCapacity
          this.printDisable = false
          let params = {
            customId: '',
            factoryMaterialNumber: val[0].materialCode
          }
          // 获取客户信息
          getDetailByFactoryMaterialNumber(params).then((res) => {
            if (res.data) {
              if (res.data.length > 1 && !val[0].customId) {
                this.customList = res.data
                this.batchDialogVisible = true
              } else if (val[0].customId) {
                this.labelPrintData.customId = val[0].customId
                this.labelPrintData.customMaterialNumber =
                  val[0].customMaterialNumber
              } else {
                this.labelPrintData.customId = res.data[0].customId
                this.labelPrintData.customMaterialNumber =
                  res.data[0].customMaterialNumber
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
      },
      batchResultClose() {
        this.batchDialogVisible = false
      }
    }
  }
</script>

<style scoped></style>
