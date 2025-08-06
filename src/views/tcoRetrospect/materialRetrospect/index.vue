<template>
  <div>
    <list-page :table-columns="tableColumns"
               :show-operation="false"
               :query-function="queryFunction"
               :query-form-rules="queryFormRules"
               :query-form-config="queryFormConfig"
               :query-form-data="queryFormData"></list-page>
  </div>
</template>

<script>
import {materialRetrospect} from "@/api/tcoRetrospect/materialRetrospect/materialRetrospect"

export default {
  name: "materialRetrospect",
  data() {
    return {
      queryFunction: materialRetrospect,
      queryFormData: {
        batchCode: ''
      },
      queryFormConfig: [
        {itemType: 'input', prop: 'batchCode', placeholder: '厂内批次编码'},
      ],
      queryFormRules: {
        batchCode: [
          {required: true, message: '厂内批次编码不能为空', trigger: 'blur'}
        ]
      },
      tableColumns: [
        {label: '序号', type: 'index',width:'50'},
        {label: '厂内批次编码', prop: 'batchCode'},
        {label: '客户批次编码', prop: 'customCode'},
        {label: '料号', prop: 'materialCode', formatter: (value) => {
            return value.labelPrintInfo.materialCode
          }},
        {label: '打印时间', prop: 'createTime', formatter: (value) => {
            return value.labelPrintInfo.createTime
          }},
        {label: '打印人', prop: 'createUser', formatter: (value) => {
            return value.labelPrintInfo.createUser
          }},
        {label: '原材料批次编码', prop: 'materialCode', formatter: (value) => {
            return value.labelPrintInfo.feedingList.length>0?value.labelPrintInfo.feedingList[0].materialCode:"";
          }},
        {label: '投料时间', prop: 'createTime', formatter: (value) => {
            return value.labelPrintInfo.feedingList.length>0?value.labelPrintInfo.feedingList[0].createTime:"";
          }},
        {label: '投料人', prop: 'createUser', formatter: (value) => {
            return value.labelPrintInfo.feedingList.length>0?value.labelPrintInfo.feedingList[0].createUser:"";
          }},
      ]
    }
  }
}
</script>

<style scoped>

</style>
