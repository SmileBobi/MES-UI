<template>
  <div>
    <curd-page
      :table-columns="tableColumns"
      :query-function="pageQueryFunction"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :add-form-config="addFormConfig"
      :add-form-data="addFormData"
      :add-form-rules="addFormRules"
      :add-function="addFunction"
      :showOperation="false"
    >
    </curd-page>
  </div>
</template>

<script>
import {pageQuery,add} from "@/api/tcoRetrospect/factoryCustomLabelCompare/factoryCustomLabelCompare"

export default {
  name: "feeding",
  data() {
    return {
      pageQueryFunction: pageQuery,
      addFunction: add,
      queryFormData: {
        batchCode: '',
        customCode: '',
        createNickname: '',
        createTimeInterval: []
      },
      addFormData: {
        batchCode: '',
        customCode: ''
      },
      addFormConfig: [
        {itemType: 'input', prop: 'batchCode', label: '厂内批次编码', placeholder: '请扫码'},
        {itemType: 'input', prop: 'customCode', label: '客户批次编码', placeholder: '请扫码'}
      ],
      addFormRules: {
        batchCode: [
          {required: true, message: '厂内批次编码不能为空', trigger: 'blur'}
        ],
        customCode: [
          {required: true, message: '客户批次编码不能为空', trigger: 'blur'}
        ]
      },
      tableColumns: [
        {label: '序号', type: 'index',width:'50'},
        {label: '厂内批次编码', prop: 'batchCode'},
        {label: '客户批次编码', prop: 'customCode'},
        {label: '记录时间', prop: 'createTime'},
        {label: '记录人', prop: 'createUser'}
      ]
    }
  },
  computed: {
    queryFormConfig() {
      return [
        {itemType: 'input', prop: 'batchCode', placeholder: '厂内批次编码'},
        {itemType: 'input', prop: 'customCode', placeholder: '客户批次编码'},
        {itemType: 'input', prop: 'createNickname', placeholder: '记录人'},
        {
          itemType: 'datePicker',
          prop: 'createTimeInterval',
          type: 'datetimerange',
          valueFormat: 'yyyy-MM-dd HH:mm:ss',
          startPlaceholder: '记录开始时间',
          endPlaceholder: '记录结束时间'
        },
      ]
    }
  }
}
</script>

<style scoped>

</style>
