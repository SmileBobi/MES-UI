<template>
  <div>
    <curd-page
      ref="pageRef"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :header-action="false"
      :showOperation="false"
    >
      <template slot="resetQuantity" slot-scope="row">
        {{ row.plannedQuantity - row.accomplishQuantity }}
      </template>
    </curd-page>
  </div>
</template>

<script>
import {pageQuery} from "@/api/productOrderDetail"

export default {
  name: "ProductOrderDetail",
  data() {
    return {
      pageQueryFunction: pageQuery,
      queryFormData: {
        orderId: '',
        materialCode: '',
        createTimeInterval: []
      },
      queryFormConfig: [
        {itemType: 'input', prop: 'orderId', placeholder: '订单编号'},
        {itemType: 'input', prop: 'materialCode', placeholder: '物料编号'},
        {
          itemType: 'datePicker',
          prop: 'createTimeInterval',
          type: 'datetimerange',
          valueFormat: 'yyyy-MM-dd HH:mm:ss',
          startPlaceholder: '创建时间',
          endPlaceholder: '创建时间'
        }
      ],
      tableColumns: [
        {label: '订单编号', prop: 'orderId'},
        {label: '物料编号', prop: 'materialCode'},
        {label: '计划数量', prop: 'plannedQuantity'},
        {label: '未清零数量', prop: 'resetQuantity', hasSlot: true},
        {label: 'OK数量', prop: 'okQuantity'},
        {label: 'NG数量', prop: 'ngQuantity'},
        {label: '工序编号', prop: 'procedureCode'},
        {label: '工序名称', prop: 'procedureName'},
        {label: '通过率', prop: 'percent'},
      ]
    }
  }
}
</script>

<style scoped>

</style>
