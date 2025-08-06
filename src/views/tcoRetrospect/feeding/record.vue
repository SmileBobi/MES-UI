<template>
  <div>
    <curd-page
      ref="pageRef"
      :table-columns="tableColumns"
      :query-function="pageQueryFunction"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      curdFormLabelWidth="120px"
      dialogWidth="850px"
      checkbox
      @onSelect="handleSelectionChange"
      :update-form-config="updateFormConfig"
      :update-form-rules="updateFormRules"
      :update-function="editFunction"
      :edit-form-slots="updateFormSlots"
      :update-form-column="2"
    >
      <template v-slot:shipmentItemNo="scope">
        <filter-select
          :disabled="true"
          v-model="scope.form.shipmentItemNo"
          :options="shipmentItemList"
          option-label="tcoMaterialCode"
          option-value="tcoMaterialCode"
        ></filter-select>
      </template>
      <template v-slot:classes="scope">
        <el-input
          :disabled="true"
          v-model="scope.form.classes"
          disabled
        ></el-input>
      </template>
      <template v-slot:copperPlateModel="scope">
        <el-select
          :disabled="true"
          v-model="scope.form.copperPlateModel"
          placeholder="请选择"
          style="width: 100%"
        >
          <el-option
            v-for="item in copperList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
      </template>
      <template v-slot:finishedProductMaterialCode="scope">
        <filter-select
          :disabled="true"
          v-model="scope.form.finishedProductMaterialCode"
          :options="orderIdList"
          option-label="code"
          option-value="code"
          @change="finishedProductMaterialCodeChange"
        ></filter-select>
      </template>
      <template #more-actions>
        <printer
          :isEditPrintNum="true"
          :editPrintNumToDefalut="printNum"
          style="margin-left: 10px"
          :isShow="true"
          :print-data="printData"
          :print-type="printType"
          :print-disable="printDisable"
          @before-print="printBeforeToDo"
        />
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery, rePrint, edit } from '@/api/tcoRetrospect/feeding/record'
  import FilterSelect from '@/components/FilterSelect'
  import {
    getMaterialBill,
    getMaterialBatch
  } from '@/api/tcoRetrospect/feeding/feeding'
  import { allOrderId } from '@/api/productOrder'
  import Printer from '@/components/FeedingPrinter'
  export default {
    name: 'feeding',
    components: { Printer, FilterSelect },
    data() {
      return {
        printDisable: true,
        printNum: 1,
        printType: 'feeding',
        pageQueryFunction: pageQuery,
        editFunction: edit,
        shipmentItemList: [],
        orderIdList: [],
        queryFormData: {
          materialCode: '',
          finishedProductMaterialCode: '',
          classes: '',
          createUser: '',
          createTimeInterval: [],
          copperPlateModel: '',
          qrCode: ''
        },
        tableColumns: [
          { label: '序号', type: 'index', width: '50' },
          {
            label: '成品料号',
            prop: 'finishedProductMaterialCode',
            width: 120
          },
          {
            label: 'TCO料号',
            prop: 'shipmentItemNo',
            width: 120
          },
          { label: '铜片类别', prop: 'copperPlateModel' },
          { label: '打印日期', prop: 'printTime', width: 100 },
          { label: '班次', prop: 'classes' },
          { label: '数量', prop: 'count' },
          { label: '剩余数量', prop: 'residueCount' },
          { label: '摆放数量', prop: 'swingCount' },
          { label: 'NG数量', prop: 'ngCount' },
          // {
          //   label: '已消耗数量',
          //   prop: 'deductionOfRemainingQuantity',
          //   width: 120
          // },
          { label: '原材料批次号', prop: 'materialCode', width: 120 },
          { label: '是否结转', prop: 'isForward', enumType: 'YN' },
          { label: '二维码', prop: 'qrCode', width: 180 },
          { label: '打印时间', prop: 'createTime', width: 100 },
          { label: '打印人', prop: 'createUser' },
          {
            label: '打印次数',
            prop: 'number'
          }
        ],
        updateFormSlots: [
          {
            slotName: 'shipmentItemNo',
            curdSlotName: 'shipmentItemNo'
          },
          {
            slotName: 'classes',
            curdSlotName: 'classes'
          },
          {
            slotName: 'finishedProductMaterialCode',
            curdSlotName: 'finishedProductMaterialCode'
          },
          {
            slotName: 'copperPlateModel',
            curdSlotName: 'copperPlateModel'
          }
        ],
        updateFormRules: {
          deductionOfRemainingQuantity: [
            { required: true, message: '已消耗数量不能为空', trigger: 'blur' }
          ]
        },
        printFormData: {
          finishedProductMaterialCode: '',
          materialCode: '',
          printedQuantity: '',
          residuePrintQuantity: '',
          classes: '',
          createTime: '',
          copperPlateModel: '',
          count: '',
          qrCode: '',
          feedingId: ''
        },
        copperList: [
          { label: 'CU8', value: 'CU8' },
          { label: 'CU9', value: 'CU9' },
          { label: 'CU10', value: 'CU10' }
        ]
      }
    },
    computed: {
      queryFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'materialCode',
            placeholder: '原材料批次号'
          },
          {
            itemType: 'input',
            prop: 'finishedProductMaterialCode',
            placeholder: '成品料号'
          },
          { itemType: 'input', prop: 'classes', placeholder: '班次' },
          { itemType: 'input', prop: 'createUser', placeholder: '打印人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '打印开始时间',
            endPlaceholder: '打印结束时间'
          },
          {
            itemType: 'select',
            prop: 'copperPlateModel',
            placeholder: '铜片类别',
            enum: 'COPPEESHEET_TYPE'
          },
          {
            itemType: 'input',
            prop: 'qrCode',
            placeholder: '二维码'
          }
        ]
      },
      printData() {
        return {
          finishedProductMaterialCode:
            this.printFormData.finishedProductMaterialCode,
          materialCode: this.printFormData.materialCode,
          printedQuantity: this.printFormData.printedQuantity,
          residuePrintQuantity: this.printFormData.residuePrintQuantity,
          classes: this.printFormData.classes,
          createTime: this.printFormData.createTime,
          copperPlateModel: this.printFormData.copperPlateModel,
          count: this.printFormData.count,
          packageNumber: 1,
          qrCode: this.printFormData.qrCode,
          feedingId: this.printFormData.feedingId
        }
      },
      updateFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'finishedProductMaterialCode',
            label: '成品料号',
            hasSlot: true,
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'shipmentItemNo',
            label: 'TCO料号',
            placeholder: '请选择',
            hasSlot: true,
            disabled: true
          },
          {
            itemType: 'select',
            prop: 'copperPlateModel',
            placeholder: '铜片',
            label: '铜片',
            hasSlot: true,
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'createTime',
            label: '打印日期',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'classes',
            label: '班别',
            disabled: true,
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'count',
            label: '数量',
            placeholder: '请输入',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'residueCount',
            label: '剩余数量',
            placeholder: '请输入',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'deductionOfRemainingQuantity',
            label: '已消耗数量',
            placeholder: '请输入'
          },
          {
            itemType: 'input',
            prop: 'materialCode',
            label: '原材料批次号',
            placeholder: '请扫码',
            disabled: true
          }
        ]
      }
    },
    methods: {
      handleSelectionChange(data) {
        console.log(data)
        if (data.length == 1) {
          this.printDisable = false
          this.printFormData.count = data[0].count
          this.printFormData.finishedProductMaterialCode =
            data[0].finishedProductMaterialCode
          this.printFormData.createTime = data[0].createTime
          this.printFormData.materialCode = data[0].materialCode
          this.printFormData.printedQuantity = data[0].printedQuantity
          this.printFormData.residuePrintQuantity = data[0].residuePrintQuantity
          this.printFormData.copperPlateModel = data[0].copperPlateModel
          this.printFormData.qrCode = data[0].qrCode
          this.printFormData.feedingId = data[0].id
        } else if (data.length > 1) {
          this.$message.warning('请选择一条数据进行打印！')
          this.printDisable = true
        }
      },
      async printBeforeToDo(printDataList) {
        console.log(printDataList)
        let data = {
          id: printDataList[0].feedingId
        }
        rePrint(data).then((res) => {
          this.$refs.pageRef.query(this.queryFormData)
        })
      },
      finishedProductMaterialCodeChange(e) {
        let data = {
          materialCode: e,
          pageIndex: 1,
          pageSize: 10
        }
        getMaterialBill(data).then((res) => {
          this.shipmentItemList = res.data
        })
        let param = {
          code: e,
          pageIndex: 1,
          pageSize: 10
        }
        getMaterialBatch(param).then((res) => {
          if (res.data.data.length > 0) {
            if (res.data.data[0].deductType == 'releaseLabel') {
              this.addFormRules.copperPlateModel = [
                { required: true, message: '铜片不能为空', trigger: 'blur' }
              ]
            } else {
              this.addFormRules.copperPlateModel = []
            }
            let batchNum = res.data.data[0].batchNum
            this.copperList = []
            if (batchNum == 1) {
              this.copperList = [{ label: 'CU8', value: 'CU8' }]
            }
            if (batchNum == 2) {
              this.copperList = [
                { label: 'CU8', value: 'CU8' },
                { label: 'CU9', value: 'CU9' }
              ]
            }
          }
        })
      },

      initOrderIdList() {
        allOrderId().then((res) => {
          this.orderIdList = res.data
        })
      }
    },
    mounted() {
      this.initOrderIdList()
    }
  }
</script>

<style scoped></style>
