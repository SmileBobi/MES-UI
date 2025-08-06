<template>
  <div>
    <curd-page
      ref="pageRef"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :header-action="false"
      :checkbox="true"
      @onSelect="checkboxSelect"
      :showOperation="true"
    >
      <template slot="resetQuantity" slot-scope="row">
        {{ row.plannedQuantity - row.accomplishQuantity }}
      </template>
      <template #more-actions>
        <custom-upload
          style="display: inline; margin-left: 10px"
          identifier="productionLineOrder"
          template-file-name="订单列表模板"
        >
          <el-button>导入</el-button>
        </custom-upload>
        <batch-handler
          :batch-handle-fun="batchHandleFun"
          :selected-data="selected"
          :is-review="true"
          :is-order-close="true"
          identifying="orderId"
          @curdQuery="curdQuery"
        ></batch-handler>
      </template>
      <template #more-operations="scope">
        <el-button @click="orderPlanClick(scope.row)">进度详情</el-button>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery, batchHandle } from '@/api/productOrder'

  export default {
    name: 'ProductOrder',
    data() {
      return {
        selected: [],
        machineTypeList: [],
        pageQueryFunction: pageQuery,
        batchHandleFun: batchHandle,
        queryFormData: {
          orderId: '',
          parentOrderId: '',
          status: null,
          closeStatus: null,
          materialCode: '',
          workCenterName: '',
          createUser: '',
          certificateTimeInterval: '',
          createTimeInterval: [],
          machineTypeName: ''
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'orderId', placeholder: '单据编号' },
          {
            itemType: 'input',
            prop: 'parentOrderId',
            placeholder: '母订单编号'
          },
          { itemType: 'input', prop: 'materialCode', placeholder: '物料编号' },
          {
            itemType: 'input',
            prop: 'workCenterName',
            placeholder: '工作中心名称'
          },
          {
            itemType: 'select',
            prop: 'status',
            placeholder: '单据状态',
            enum: 'REVIEW_STATUS'
          },
          {
            itemType: 'select',
            prop: 'closeStatus',
            placeholder: '结案状态',
            enum: 'CLOSE_STATUS'
          },
          {
            itemType: 'datePicker',
            prop: 'certificateTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '凭证开始时间',
            endPlaceholder: '凭证结束时间'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '创建时间',
            endPlaceholder: '创建时间'
          },
          {
            itemType: 'input',
            prop: 'machineTypeName',
            placeholder: '机种名称'
          }
        ],
        tableColumns: [
          { label: '单据编号', prop: 'orderId', width: 80 },
          { label: '母订单编号', prop: 'parentOrderId', width: 120 },
          { label: '订单类别', prop: 'orderTypeDesc', width: 100 },
          { label: '凭证时间', prop: 'certificateTime', width: 150 },
          {
            label: '单据状态',
            prop: 'status',
            enumType: 'REVIEW_STATUS',
            width: 80
          },
          {
            label: '结案状态',
            prop: 'closeStatus',
            enumType: 'CLOSE_STATUS',
            width: 80
          },
          { label: '物料编号', prop: 'materialCode', width: 150 },
          { label: '工作中心名称', prop: 'workCenterName', width: 120 },
          // {label: '销售订单数量', prop: 'workCenterName'},
          { label: '单位', prop: 'unit', width: 60 },
          { label: '机种名称', prop: 'machineTypeName' },
          // {label: '领料状态', prop: 'workCenterName'},
          {
            label: '未清零数量',
            prop: 'resetQuantity',
            width: 120,
            hasSlot: true
          },
          { label: '完成数量', prop: 'accomplishQuantity' },
          { label: '计划数量', prop: 'plannedQuantity' },
          { label: '放宽量', prop: 'relaxationQuantity' },
          { label: '创建时间', prop: 'createTime', width: 150 },
          { label: '创建人', prop: 'createUserName' },
          { label: '修改人', prop: 'updateUserName' }
        ]
      }
    },
    computed: {},
    mounted() {},
    methods: {
      curdQuery() {
        this.$refs.pageRef.query(this.queryFormData)
      },
      orderPlanClick(row) {
        console.log('order', row)
        this.$router.push(`/Order/productOrderPlan/${row.orderId}`)
      },
      checkboxSelect(data) {
        this.selected = data
      }
    }
  }
</script>

<style scoped></style>
