<template>
  <div>
    <curd-page
      ref="pageRef"
      :table-columns="tableColumns"
      :query-function="pageQueryFunction"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      @operationChange="operationChange"
      :addFormColumn="2"
      curdFormLabelWidth="120px"
      dialogWidth="850px"
      export-identifier="feedingExport"
      export-file-name="TCO投料数据"
      checkbox
      @onSelect="handleSelectionChange"
      :show-operation="false"
    >
      <template #more-actions>
        <batch-operate
          operation="确认"
          :operation-function="confirmFunction"
          identify-key="id"
          :param-list="batchOperateParamList"
          @operation-complete="refresh"
        ></batch-operate>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery, confirm } from '@/api/tcoRetrospect/feeding/tcoFeeding'
  import { queryAll } from '@/api/material/material'
  import { allProductionLine } from '@/api/productionLine'
  import { getRelationByCode } from '@/api/tcoRetrospect/feddingRelation/feedingRelation'
  import BatchOperate from '@/components/BatchOperate'

  export default {
    name: 'tcoFeedingConfirm',
    components: { BatchOperate },
    data() {
      return {
        operation: '',
        materialList: [],
        productionLineList: [],
        pageQueryFunction: pageQuery,
        queryFormData: {
          materialCode: '',
          finishedProductMaterialCode: '',
          shipmentItemNo: '',
          createNickname: '',
          createTimeInterval: [],
          confirmStatus: ''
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
      refresh() {
        this.$refs.pageRef.query(this.queryFormData)
      },
      handleSelectionChange(val) {
        this.selectedRows = val
      }
    },
    mounted() {
      this.initMaterialList()
      this.initProductionLineList()
    }
  }
</script>

<style scoped></style>
