<template>
  <div>
    <curd-page
      ref="pageRef"
      :table-columns="tableColumns"
      :query-function="pageQueryFunction"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :add-form-config="addFormConfig"
      :add-form-data="addFormData"
      :add-form-rules="addFormRules"
      :add-function="addFunction"
      @operationChange="operationChange"
      :addFormColumn="2"
      :update-form-column="2"
      curdFormLabelWidth="120px"
      dialogWidth="850px"
      :add-form-slots="addFormSlots"
      export-identifier="feedingExport"
      export-file-name="TCO投料数据"
      checkbox
      @onSelect="handleSelectionChange"
      :update-form-config="updateFormConfig"
      :update-form-rules="updateFormRules"
      :update-function="editFunction"
      :edit-form-slots="updateFormSlots"
      operation-width="200px"
      @dialogVisible="scanOperate"
    >
      <template #more-actions>
        <el-button :disabled="printDisable" @click="onForward">结转</el-button>
        <printer
          style="float: right; margin-top: 0.5px; margin-left: 10px"
          :print-type="printType"
          :print-data="printData"
          :print-disable="printDisable"
          :isEditPrintNum="true"
          :editPrintNumToDefalut="printNum"
        />
      </template>
      <template v-slot:shipmentItemNo="scope">
        <filter-select
          v-model="addFormData.shipmentItemNo"
          v-if="operation === 'add'"
          :options="shipmentItemList"
          option-label="tcoMaterialCode"
          option-value="tcoMaterialCode"
        ></filter-select>
        <filter-select
          :disabled="true"
          v-model="scope.form.shipmentItemNo"
          :options="shipmentItemList"
          v-if="operation === 'update'"
          option-label="tcoMaterialCode"
          option-value="tcoMaterialCode"
        ></filter-select>
      </template>

      <template v-slot:productionLineId="scope">
        <filter-select
          v-model="addFormData.productionLineId"
          v-if="operation === 'add'"
          :options="productionLineList"
          option-label="name"
          option-value="productionLineId"
        ></filter-select>
        <filter-select
          :disabled="true"
          v-model="scope.form.productionLine"
          :options="productionLineList"
          v-if="operation === 'update'"
          option-label="name"
          option-value="productionLineId"
        ></filter-select>
      </template>

      <template v-slot:addTime="scope">
        <el-date-picker
          v-model="addFormData.feedingTime"
          v-if="operation === 'add'"
          placeholder="选择日期时间"
          :default-time="['00:00:00', '23:59:59']"
          value-format="yyyy-MM-dd HH:mm:ss"
        ></el-date-picker>
      </template>

      <template v-slot:orderId="scope">
        <filter-select
          v-model="addFormData.orderId"
          v-if="operation === 'add'"
          @change="orderIdChange"
          :options="orderIdList"
          option-label="orderId"
          option-value="orderId"
        ></filter-select>
        <filter-select
          :disabled="true"
          v-model="scope.form.orderId"
          :options="orderIdList"
          v-if="operation === 'update'"
          @change="orderIdChange"
          option-label="orderId"
          option-value="orderId"
        ></filter-select>
      </template>
      <template v-slot:finishedProductMaterialCode="scope">
        <filter-select
          v-model="addFormData.finishedProductMaterialCode"
          v-if="operation === 'add'"
          :options="materialList"
          option-label="code"
          option-value="code"
          @change="finishedProductMaterialCodeChange"
        ></filter-select>
        <filter-select
          :disabled="true"
          v-model="scope.form.finishedProductMaterialCode"
          :options="orderIdList"
          v-if="operation === 'update'"
          option-label="code"
          option-value="code"
          @change="finishedProductMaterialCodeChange"
        ></filter-select>
      </template>
      <template v-slot:classes="scope">
        <el-input
          v-model="addFormData.classes"
          v-if="operation === 'add'"
          disabled
        ></el-input>
        <el-input
          :disabled="true"
          v-model="scope.form.classes"
          v-if="operation === 'update'"
          disabled
        ></el-input>
      </template>
      <template v-slot:copperPlateModel="scope">
        <el-select
          v-model="addFormData.copperPlateModel"
          v-if="operation === 'add'"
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

        <el-select
          :disabled="true"
          v-model="scope.form.copperPlateModel"
          v-if="operation === 'update'"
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
      <template #more-operations="scope">
        <el-button @click="onPrint(scope.row)" :disabled="printDisb(scope.row)">
          打印
        </el-button>
      </template>
    </curd-page>
    <el-dialog
      title="打印"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :visible.sync="dialogVisiblePrint"
      @close="dialogVisiblePrint = false"
      width="50%"
    >
      <custom-form
        label-width="100px"
        ref="editPassRef"
        :column="2"
        :footer="false"
        :form-config="printFormConfig"
        :model="printFormData"
        :rules="printtRules"
      ></custom-form>
      <span
        slot="footer"
        class="dialog-footer"
        style="display: flex; justify-content: flex-end"
      >
        <el-button @click="dialogVisiblePrint = false">取 消</el-button>
        <FeedingPrinter
          :print-data="feedingPrintData"
          :print-type="feedingprintType"
        />
      </span>
    </el-dialog>
    <el-dialog
      title="结转"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :visible.sync="dialogVisibleForward"
      @close="dialogVisibleForward = false"
      width="50%"
    >
      <custom-form
        label-width="80px"
        :column="2"
        :footer="false"
        ref="forwardForm"
        :form-config="forwardFormConfig"
        :model="forwardFormData"
        :rules="forwardRules"
      >
        <template v-slot:orderId="scope">
          <filter-select
            v-model="forwardFormData.orderId"
            :options="orderIdList"
            option-label="orderId"
            option-value="orderId"
          ></filter-select>
        </template>

        <template v-slot:shipmentItemNo="scope">
          <filter-select
            v-model="forwardFormData.shipmentItemNo"
            :options="shipmentItemList"
            option-label="tcoMaterialCode"
            option-value="tcoMaterialCode"
          ></filter-select>
        </template>

        <template v-slot:productionLineId="scope">
          <filter-select
            v-model="forwardFormData.productionLineId"
            :options="productionLineList"
            option-label="name"
            option-value="productionLineId"
          ></filter-select>
        </template>
        <template v-slot:finishedProductMaterialCode="scope">
          <filter-select
            v-model="forwardFormData.finishedProductMaterialCode"
            :options="materialList"
            option-label="code"
            option-value="code"
            @change="finishedProductMaterialCodeChange"
          ></filter-select>
        </template>
      </custom-form>
      <span
        slot="footer"
        class="dialog-footer"
        style="display: flex; justify-content: flex-end"
      >
        <el-button @click="onForwardSub" type="primary">提 交</el-button>
        <el-button @click="dialogVisibleForward = false">取 消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import {
    pageQuery,
    add,
    edit,
    del,
    confirm,
    getClasses,
    getMaterialBill,
    getMaterialBatch,
    forward
  } from '@/api/tcoRetrospect/feeding/feeding'
  import { queryAll } from '@/api/material/material'
  import { allProductionLine } from '@/api/productionLine'
  import FilterSelect from '@/components/FilterSelect'
  import { getRelationByCode } from '@/api/tcoRetrospect/feddingRelation/feedingRelation'
  import { allOrderId, getOrderByOrderId } from '@/api/productOrder'
  import FeedingPrinter from '@/components/FeedingPrinter'
  import Printer from '@/components/Printer'
  import scan from '@/utils/scan'

  export default {
    name: 'feeding',
    components: { FilterSelect, FeedingPrinter, Printer },
    data() {
      return {
        printDisable: true,
        printNum: 1,
        operation: '',
        materialList: [],
        productionLineList: [],
        orderIdList: [],
        shipmentItemList: [],
        pageQueryFunction: pageQuery,
        addFunction: add,
        editFunction: edit,
        addFormSlots: [
          {
            slotName: 'productionLineId',
            curdSlotName: 'productionLineId'
          },
          {
            slotName: 'shipmentItemNo',
            curdSlotName: 'shipmentItemNo'
          },
          {
            slotName: 'addTime',
            curdSlotName: 'addTime'
          },
          {
            slotName: 'orderId',
            curdSlotName: 'orderId'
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
        queryFormData: {
          productionLine: '',
          materialCode: '',
          finishedProductMaterialCode: '',
          shipmentItemNo: '',
          createNickname: '',
          createTimeInterval: [],
          confirmStatus: ''
        },
        addFormData: {
          orderId: '',
          // orderQuantity: '',
          materialCode: '',
          finishedProductMaterialCode: '',
          shipmentItemNo: '',
          model: '',
          productionLineId: '',
          count: '',
          feedingTime: new Date(),
          classes: ''
        },
        addFormRules: {
          materialCode: [
            { required: true, message: '原材料批次号不能为空', trigger: 'blur' }
          ],
          finishedProductMaterialCode: [
            { required: true, message: '成品料号不能为空', trigger: 'blur' }
          ],
          shipmentItemNo: [
            { required: true, message: '料号不能为空', trigger: 'blur' }
          ],
          productionLineId: [
            { required: true, message: '线别不能为空', trigger: 'blur' }
          ],
          feedingTime: [
            { required: true, message: '投料时间不能为空', trigger: 'blur' }
          ],
          count: [
            { required: true, message: '领料数不能为空', trigger: 'blur' }
          ],
          model: [{ required: true, message: '型号不能为空', trigger: 'blur' }],
          copperPlateModel: []
        },
        updateFormSlots: [
          {
            slotName: 'productionLineId',
            curdSlotName: 'productionLineId'
          },
          {
            slotName: 'shipmentItemNo',
            curdSlotName: 'shipmentItemNo'
          },
          {
            slotName: 'addTime',
            curdSlotName: 'addTime'
          },
          {
            slotName: 'orderId',
            curdSlotName: 'orderId'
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
        tableColumns: [
          { label: '序号', type: 'index', width: '50' },
          { label: '订单编码', prop: 'orderId', width: '80' },
          { label: '班次', prop: 'classes', width: '50' },
          { label: '线别', prop: 'productionLine', width: '110' },
          {
            label: '成品料号',
            prop: 'finishedProductMaterialCode',
            width: 150
          },
          { label: 'TCO料号', prop: 'shipmentItemNo', width: 150 },
          { label: '型号', prop: 'model' },
          { label: '铜片类别', prop: 'copperPlateModel' },
          { label: '原材料批次号', prop: 'materialCode', width: 150 },
          { label: '领料数', prop: 'count' },
          // { label: '已打印数量', prop: 'printedQuantity', width: '100' },
          // {
          //   label: '已消耗数量',
          //   prop: 'deductionOfRemainingQuantity',
          //   width: '100'
          // },
          {
            label: '摆放数量',
            prop: 'swingTco',
            width: '100'
          },
          {
            label: 'NG数量',
            prop: 'ngCount',
            width: '100'
          },
          { label: '投料人', prop: 'createUser' },
          { label: '投料时间', prop: 'createTime', width: 180 },
          { label: '确认人', prop: 'confirmUser' },
          { label: '确认时间', prop: 'confirmTime', width: 180 },
          {
            label: '确认状态',
            prop: 'confirmStatus',
            enumType: 'CONFIRM_STATUS'
          }
        ],
        /******* 查询结果展示 ********/
        selectedRows: [],
        confirmFunction: confirm,
        dialogVisiblePrint: false,
        printFormConfig: [
          {
            itemType: 'input',
            prop: 'finishedProductMaterialCode',
            label: '成品料号',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'copperPlateModel',
            label: '铜片类型',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'createTime',
            label: '日期',
            disabled: true
          },
          { itemType: 'input', prop: 'classes', label: '班次', disabled: true },
          { itemType: 'input', prop: 'count', label: '数量' },
          {
            itemType: 'input',
            prop: 'materialCode',
            label: '原材料批次号',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'printedQuantity',
            label: '已打印数',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'residuePrintQuantity',
            label: '剩余可打印数',
            disabled: true
          }
        ],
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
          feedingId: '',
          printTime: ''
        },
        printtRules: {},
        copperList: [
          { label: 'CU8', value: 'CU8' },
          { label: 'CU9', value: 'CU9' },
          { label: 'CU10', value: 'CU10' }
        ],
        lastScanStr: '',
        startReport: false,
        reporting: false,
        selectedPrint: {},
        scanStr: '',
        forwardFormData: {
          orderId: '',
          finishedProductMaterialCode: '',
          shipmentItemNo: '',
          model: '',
          productionLineId: '',
          forwardCount: ''
        },
        forwardRules: {
          finishedProductMaterialCode: [
            { required: true, message: '成品料号不能为空', trigger: 'blur' }
          ],
          shipmentItemNo: [
            { required: true, message: '料号不能为空', trigger: 'blur' }
          ],
          productionLineId: [
            { required: true, message: '线别不能为空', trigger: 'blur' }
          ],
          model: [{ required: true, message: '型号不能为空', trigger: 'blur' }],

          forwardCount: [
            { required: true, message: '结转数量不能为空', trigger: 'blur' }
          ]
        },
        dialogVisibleForward: false
      }
    },
    computed: {
      batchOperateParamList() {
        if (this.selectedRows.length === 0) {
          return []
        } else {
          return this.selectedRows.map((item) => {
            return {
              id: item.id
            }
          })
        }
      },
      queryFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'productionLine',
            placeholder: '线别'
          },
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
          { itemType: 'input', prop: 'shipmentItemNo', placeholder: 'TCO料号' },
          { itemType: 'input', prop: 'createNickname', placeholder: '投料人' },

          {
            itemType: 'select',
            prop: 'confirmStatus',
            placeholder: '确认状态',
            enum: 'CONFIRM_STATUS'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '投料开始时间',
            endPlaceholder: '投料结束时间'
          }
        ]
      },
      addFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'orderId',
            label: '订单编码',
            placeholder: '请选择',
            hasSlot: true
          },
          // {
          //   itemType: 'input',
          //   prop: 'orderQuantity',
          //   label: '订单数量',
          //   disabled: true
          // },
          {
            itemType: 'input',
            prop: 'productionLineId',
            label: '线别',
            placeholder: '请选择',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'finishedProductMaterialCode',
            label: '成品料号',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'shipmentItemNo',
            label: 'TCO料号',
            placeholder: '请选择',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'model',
            label: '型号',
            disabled: this.reporting
          },
          {
            itemType: 'input',
            prop: 'materialCode',
            label: '原材料批次号',
            placeholder: '请扫码',
            disabled: this.startReport
          },
          {
            itemType: 'input',
            prop: 'count',
            label: '领料数',
            placeholder: '请输入',
            disabled: this.reporting
          },
          {
            itemType: 'datePicker',
            prop: 'feedingTime',
            label: '投料时间',
            type: 'datetime'
          },
          {
            itemType: 'select',
            prop: 'copperPlateModel',
            placeholder: '铜片',
            label: '铜片',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'classes',
            label: '班别',
            disabled: true,
            hasSlot: true
          }
        ]
      },
      updateFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'orderId',
            label: '订单编码',
            placeholder: '请选择',
            hasSlot: true
          },
          // {
          //   itemType: 'input',
          //   prop: 'orderQuantity',
          //   label: '订单数量',
          //   disabled: true
          // },
          {
            itemType: 'input',
            prop: 'productionLineId',
            label: '线别',
            placeholder: '请选择',
            hasSlot: true,
            disabled: true
          },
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
          { itemType: 'input', prop: 'model', label: '型号', disabled: true },
          {
            itemType: 'input',
            prop: 'materialCode',
            label: '原材料批次号',
            placeholder: '请扫码',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'count',
            label: '领料数',
            placeholder: '请输入',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'printedQuantity',
            label: '已打印数量',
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
            itemType: 'datePicker',
            prop: 'createTime',
            label: '投料时间',
            type: 'datetime',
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
            prop: 'classes',
            label: '班别',
            disabled: true,
            hasSlot: true
          }
        ]
      },
      feedingPrintData() {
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
          qrCode:
            this.printFormData.productionLine +
            ',' +
            this.printFormData.shipmentItemNo +
            ',' +
            this.printFormData.model +
            ',' +
            this.printFormData.materialCode,
          feedingId: this.printFormData.feedingId,
          printTime: this.printFormData.printTime
        }
      },
      printType() {
        return 'dc'
      },
      feedingprintType() {
        return 'feeding'
      },
      printData() {
        return {
          value:
            this.selectedPrint.productionLine +
            '#' +
            this.selectedPrint.finishedProductMaterialCode +
            '#' +
            this.selectedPrint.shipmentItemNo +
            '#' +
            this.selectedPrint.materialCode,
          materialCode: this.printFormData.materialCode
        }
      },
      forwardFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'orderId',
            label: '订单编码',
            placeholder: '请选择',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'productionLineId',
            label: '线别',
            placeholder: '请选择',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'finishedProductMaterialCode',
            label: '成品料号',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'shipmentItemNo',
            label: 'TCO料号',
            placeholder: '请选择',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'model',
            label: '型号',
            disabled: this.reporting
          },
          {
            itemType: 'input',
            prop: 'forwardCount',
            label: '结转数量',
            placeholder: '',
            disabled: true
          }
        ]
      }
    },
    mounted() {
      this.scanOperate(false)
      this.initMaterialList()
      this.initProductionLineList()
      this.initOrderIdList()
      this.initClasses()
    },
    beforeDestroy() {
      scan.unSub()
    },
    methods: {
      scanOperate(type) {
        scan.sub(
          '',
          [],
          (str) => {
            let arr = str.split('#')
            if (arr && arr.length == 4) {
              this.queryFormData.productionLine = arr[0]
              this.queryFormData.finishedProductMaterialCode = arr[1]
              this.queryFormData.shipmentItemNo = arr[2]
              this.queryFormData.materialCode = arr[3]
              this.$refs.pageRef.query(this.queryFormData)
              setTimeout(() => {
                if (this.$refs.pageRef.tableData.length == 1) {
                  this.onPrint(this.$refs.pageRef.tableData[0])
                }
              }, 1000)
            } else if (!this.startReport && !this.reporting && str) {
              if (this.lastScanStr && this.lastScanStr === str) {
                this.$message({
                  type: 'warning',
                  dangerouslyUseHTMLString: true,
                  message: '<h1>请勿重复扫码</h1>'
                })
              } else {
                this.lastScanStr = str

                if (str.length == 6) {
                  this.addFormData.materialCode = str
                  this.startReport = true
                } else if (str.length >= 39) {
                  this.addFormData.model = str.substring(12, 19)
                  this.addFormData.count = str.substring(29, 33)
                  this.addFormData.materialCode = str.substring(33, 39)
                  this.startReport = true
                  this.reporting = true
                }
              }
            }
          },
          type
        )
      },
      operationChange(operation) {
        this.operation = operation
        console.log('operation:', operation)
      },
      // shipmentItemNoCodeChange() {
      //   console.log('current:', this.addFormData.shipmentItemNo)
      //   console.log('operation:', this.$refs.pageRef.dialogVisible)
      //   let operation = this.$refs.pageRef.operation
      //   if (operation === 'add' || operation === 'update') {
      //     this.queryMaterial(this.addFormData.shipmentItemNo, operation)
      //   }
      // },
      orderIdChange() {
        let operation = this.$refs.pageRef.operation
        if (operation === 'add' || operation === 'update') {
          this.queryOrder(this.addFormData.orderId, operation)
        }
      },
      queryMaterial(shipmentItemNo, operation) {
        let params = {
          materialCode: shipmentItemNo
        }
        getRelationByCode(params).then((res) => {
          console.log('records:', res)
          if (res.data !== null) {
            if (operation === 'add') {
              this.addFormData.model = res.data.model
            }
          }
        })
      },
      queryOrder(orderId, operation) {
        let params = {
          orderId: orderId
        }
        getOrderByOrderId(params).then((res) => {
          console.log('records:', res)
          if (res.data !== null) {
            if (operation === 'add') {
              // this.addFormData.orderQuantity = res.data.plannedQuantity
              this.addFormData.finishedProductMaterialCode =
                res.data.materialCode
            }
            if (operation === 'add' || operation === 'update') {
              this.finishedProductMaterialCodeChange(res.data.materialCode)
            }
          }
        })
      },
      initMaterialList() {
        queryAll().then((res) => {
          this.materialList = res.data
        })
      },
      initProductionLineList() {
        allProductionLine().then((res) => {
          this.productionLineList = res.data
        })
      },
      initOrderIdList() {
        allOrderId().then((res) => {
          this.orderIdList = res.data
        })
      },
      initClasses() {
        getClasses().then((res) => {
          this.addFormData.classes = res.data
        })
      },
      delRow(data) {
        let param = {
          id: data.id
        }
        return del(param)
      },
      refresh() {
        this.$refs.pageRef.query(this.queryFormData)
      },
      handleSelectionChange(val) {
        this.selectedRows = val
        if (this.selectedRows.length == 1) {
          this.printDisable = false
          this.selectedPrint = val[0]
          this.printFormData.materialCode =
            this.selectedPrint.shipmentItemNo + this.selectedPrint.materialCode
        } else if (this.selectedRows.length > 1) {
          this.$message.warning('请选择一条数据进行操作！')
          this.printDisable = true
        } else {
          this.printDisable = true
        }
      },
      onPrint(data) {
        if (data.confirmStatus == 2) {
          return this.$message.warning('该投料记录未确认！')
        }
        this.printFormData.count = ''
        console.log(data)
        let date = new Date()
        this.printFormData.finishedProductMaterialCode =
          data.finishedProductMaterialCode
        this.printFormData.printTime = this.dayjs().format(
          'YYYY-MM-DD HH:mm:ss'
        )
        this.printFormData.createTime = this.dayjs().format(
          'YYYY-MM-DD HH:mm:ss'
        )
        this.printFormData.materialCode = data.materialCode
        this.printFormData.printedQuantity = data.printedQuantity
        this.printFormData.residuePrintQuantity = data.residuePrintQuantity
        this.printFormData.copperPlateModel = data.copperPlateModel
        this.printFormData.feedingId = data.id
        console.log(date.getHours())
        if (date.getHours() >= 8 && date.getHours() < 20) {
          this.printFormData.classes = 'A'
        } else {
          this.printFormData.classes = 'B'
        }
        this.dialogVisiblePrint = true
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
            if (batchNum == 3) {
              this.copperList = [
                { label: 'CU8', value: 'CU8' },
                { label: 'CU9', value: 'CU9' },
                { label: 'CU10', value: 'CU10' }
              ]
            }
          }
        })
      },
      printDisb(row) {
        if (row.printedQuantity == 0 && row.deductionOfRemainingQuantity > 0) {
          return true
        }
        return false
      },
      onForward() {
        this.dialogVisibleForward = true
        this.forwardFormData.forwardCount =
          this.selectedPrint.count -
          this.selectedPrint.deductionOfRemainingQuantity
      },
      onForwardSub() {
        let data = this.forwardFormData
        data.feedingId = this.selectedPrint.id
        forward(data).then((res) => {
          this.$message.success('结转成功！')
          this.dialogVisibleForward = false
          this.$refs.pageRef.query()
          this.$refs.forwardForm.reset()
        })
      }
    }
  }
</script>

<style scoped></style>
