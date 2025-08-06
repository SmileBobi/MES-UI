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
      curdFormLabelWidth="120px"
      dialogWidth="850px"
      :add-form-slots="addFormSlots"
      export-identifier="feedingExport"
      export-file-name="TCO投料数据"
      checkbox
      @onSelect="handleSelectionChange"
      :show-operation="false"
      :summary="true"
    >
      <template v-slot:shipmentItemNo="scope">
        <filter-select
          v-model="addFormData.shipmentItemNo"
          v-if="operation === 'add'"
          :options="materialList"
          @change="shipmentItemNoCodeChange"
          option-label="code"
          option-value="code"
        ></filter-select>
        <filter-select
          v-model="scope.form.shipmentItemNo"
          :options="materialList"
          v-if="operation === 'update'"
          @change="shipmentItemNoCodeChange"
          option-label="code"
          option-value="code"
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
          v-model="scope.form.orderId"
          :options="orderIdList"
          v-if="operation === 'update'"
          @change="orderIdChange"
          option-label="orderId"
          option-value="orderId"
        ></filter-select>
      </template>

      <template v-slot:classes="scope">
        <el-input
          v-model="addFormData.classes"
          v-if="operation === 'add'"
          disabled="true"
        ></el-input>
        <el-input
          v-model="scope.form.classes"
          v-if="operation === 'update'"
          disabled="true"
        ></el-input>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import {
    pageQuery,
    add,
    del,
    confirm,
    getClasses
  } from '@/api/tcoRetrospect/feeding/tcoFeeding'
  import { queryAll } from '@/api/material/material'
  import FilterSelect from '@/components/FilterSelect'
  import { getRelationByCode } from '@/api/tcoRetrospect/feddingRelation/feedingRelation'
  import { allOrderId, getOrderByOrderId } from '@/api/productOrder'

  export default {
    name: 'tcofeeding',
    components: { FilterSelect },
    data() {
      return {
        operation: '',
        materialList: [],
        orderIdList: [],
        pageQueryFunction: pageQuery,
        addFunction: add,
        addFormSlots: [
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
          }
        ],
        queryFormData: {
          orderId: '',
          materialCode: '',
          finishedProductMaterialCode: '',
          shipmentItemNo: '',
          createNickname: '',
          createTimeInterval: [],
          confirmStatus: ''
        },
        addFormData: {
          orderId: '',
          orderQuantity: '',
          materialCode: '',
          finishedProductMaterialCode: '',
          shipmentItemNo: '',
          model: '',
          productionLine: '',
          count: '',
          feedingTime: new Date(),
          classes: ''
        },
        addFormRules: {
          orderId: [
            { required: true, message: '订单编码不能为空', trigger: 'blur' }
          ],
          materialCode: [
            { required: true, message: '原材料批次号不能为空', trigger: 'blur' }
          ],
          finishedProductMaterialCode: [
            { required: true, message: '成品料号不能为空', trigger: 'blur' }
          ],
          shipmentItemNo: [
            { required: true, message: '料号不能为空', trigger: 'blur' }
          ],
          productionLine: [
            { required: true, message: '线别不能为空', trigger: 'blur' }
          ],
          feedingTime: [
            { required: true, message: '投料时间不能为空', trigger: 'blur' }
          ],
          count: [
            { required: true, message: '领料数不能为空', trigger: 'blur' }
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
          { label: '原材料批次号', prop: 'materialCode', width: 150 },
          { label: '领料数', prop: 'count' },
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
        confirmFunction: confirm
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
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '投料开始时间',
            endPlaceholder: '投料结束时间'
          },
          {
            itemType: 'select',
            prop: 'confirmStatus',
            placeholder: '确认状态',
            enum: 'CONFIRM_STATUS'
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
          {
            itemType: 'input',
            prop: 'orderQuantity',
            label: '订单数量',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'productionLine',
            label: '线别',
            placeholder: '请输入'
          },
          {
            itemType: 'input',
            prop: 'finishedProductMaterialCode',
            label: '成品料号',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'shipmentItemNo',
            label: 'TCO料号',
            placeholder: '请选择',
            hasSlot: true
          },
          { itemType: 'input', prop: 'model', label: '型号', disabled: true },
          {
            itemType: 'input',
            prop: 'materialCode',
            label: '原材料批次号',
            placeholder: '请扫码'
          },
          {
            itemType: 'input',
            prop: 'count',
            label: '领料数',
            placeholder: '请输入'
          },
          {
            itemType: 'datePicker',
            prop: 'feedingTime',
            label: '投料时间',
            type: 'datetime'
          },
          {
            itemType: 'input',
            prop: 'classes',
            label: '班别',
            disabled: true,
            hasSlot: true
          }
        ]
      }
    },
    methods: {
      operationChange(operation) {
        this.operation = operation
        console.log('operation:', operation)
      },
      shipmentItemNoCodeChange() {
        console.log('current:', this.addFormData.shipmentItemNo)
        console.log('operation:', this.$refs.pageRef.operation)
        let operation = this.$refs.pageRef.operation
        if (operation === 'add' || operation === 'update') {
          this.queryMaterial(this.addFormData.shipmentItemNo, operation)
        }
      },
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
              this.addFormData.orderQuantity = res.data.plannedQuantity
              this.addFormData.finishedProductMaterialCode =
                res.data.materialCode
            }
          }
        })
      },
      initMaterialList() {
        queryAll().then((res) => {
          this.materialList = res.data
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
      }
    },
    mounted() {
      this.initMaterialList()
      this.initOrderIdList()
      this.initClasses()
    }
  }
</script>

<style scoped></style>
