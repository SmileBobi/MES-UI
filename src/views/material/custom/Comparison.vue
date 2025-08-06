<!--  客户物料对照 -->
<template>
  <div>
    <curd-page :query-form-config="queryFormConfig"
               :query-form-data="queryFormData"
               :query-function="pageQueryFunction"
               :table-columns="tableColumns"
               :add-form-config="addFormConfig"
               :add-form-data="addFormData"
               :add-form-rules="addFormRules"
               :add-function="addFunction"
               :update-form-config="updateFormConfig"
               :update-form-rules="updateFormRules"
               :update-function="editFunction"
               :del-function="delRow"
    >
    </curd-page>
  </div>
</template>

<script>
import {pageQuery, add, edit, del} from "@/api/customMaterialComparison"

export default {
  name: "Comparison",
  data() {
    return {
      pageQueryFunction: pageQuery,
      addFunction: add,
      editFunction: edit,
      queryFormData: {
        serialNumber: '',
        customId: '',
        factoryMaterialNumber: '',
        customMaterialNumber: '',
        createTimeInterval: []
      },
      queryFormConfig: [
        {itemType: 'input', prop: 'serialNumber', placeholder: '编号'},
        {itemType: 'input', prop: 'customId', placeholder: '客户'},
        {itemType: 'input', prop: 'factoryMaterialNumber', placeholder: '厂内料号'},
        {itemType: 'input', prop: 'customMaterialNumber', placeholder: '客户料号'},
        {
          itemType: 'datePicker',
          prop: 'createTimeInterval',
          type: 'datetimerange',
          valueFormat: 'yyyy-MM-dd HH:mm:ss',
          span: 2
        }
      ],
      tableColumns: [
        {label: '编号', prop: 'serialNumber'},
        {label: '客户', prop: 'customId'},
        {label: '厂内料号', prop: 'factoryMaterialNumber'},
        {label: '客户料号', prop: 'customMaterialNumber'},
        {label: '规格', prop: 'specification'},
        {label: '创建时间', prop: 'createTime'}
      ],
      addFormData: {
        serialNumber: '',
        customId: '',
        factoryMaterialNumber: '',
        customMaterialNumber: ''
      },
      addFormConfig: [
        {itemType: 'input', prop: 'customId', label: '客户'},
        {itemType: 'input', prop: 'factoryMaterialNumber', label: '厂内料号'},
        {itemType: 'input', prop: 'customMaterialNumber', label: '客户料号'},
        {itemType: 'input', prop: 'specification', label: '规格'},
      ],
      addFormRules: {
        customId: [
          {required: true, message: '客户必填', trigger: 'blur'},
          {max: 32, message: '客户编码长度不能超过32位', trigger: 'blur'}
        ],
        factoryMaterialNumber: [
          {required: true, message: '厂内料号必填', trigger: 'blur'},
          {max: 32, message: '厂内料号长度不能超过32位', trigger: 'blur'}
        ],
        customMaterialNumber: [
          {required: true, message: '客户料号必填', trigger: 'blur'},
          {max: 32, message: '客户料号长度不能超过32位', trigger: 'blur'}
        ],
        specification: [
          {required: true, message: '规格必填', trigger: 'blur'},
          {max: 128, message: '规格长度不能超过128位', trigger: 'blur'}
        ],
      },
      updateFormConfig: [
        {itemType: 'input', prop: 'customId', label: '客户'},
        {itemType: 'input', prop: 'factoryMaterialNumber', label: '厂内料号'},
        {itemType: 'input', prop: 'customMaterialNumber', label: '客户料号'},
        {itemType: 'input', prop: 'specification', label: '规格'},
      ],
      updateFormRules: {
        customId: [
          {required: true, message: '客户必填', trigger: 'blur'},
          {max: 32, message: '客户编码长度不能超过32位', trigger: 'blur'}
        ],
        factoryMaterialNumber: [
          {required: true, message: '厂内料号必填', trigger: 'blur'},
          {max: 32, message: '厂内料号长度不能超过32位', trigger: 'blur'}
        ],
        customMaterialNumber: [
          {required: true, message: '客户料号必填', trigger: 'blur'},
          {max: 32, message: '客户料号长度不能超过32位', trigger: 'blur'}
        ],
        specification: [
          {required: true, message: '规格必填', trigger: 'blur'},
          {max: 128, message: '规格长度不能超过128位', trigger: 'blur'}
        ],
      }
    }
  },
  methods: {
    delRow(data) {
      let param = {
        'serialNumber': data.serialNumber
      }
      return del(param)
    }
  }
}
</script>

<style scoped>

</style>
