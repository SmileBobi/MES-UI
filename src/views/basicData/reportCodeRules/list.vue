<template>
  <div>
    <curd-page
      ref="rolePage"
      :query-form-config="queryFormConfig"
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
      :header-action="false"
      :del-function="delRow"
      @operationChange="operationChange"
    ></curd-page>
  </div>
</template>

<script>
  import { pageQuery, add, edit, del } from '@/api/reportCodeRules'
  export default {
    data() {
      return {
        pageQueryFunction: pageQuery,
        addFunction: add,
        editFunction: edit,
        operation: '',
        queryFormData: {
          type: '',
          flag: ''
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'type', placeholder: '料号' },
          { itemType: 'input', prop: 'flag', placeholder: '规则' }
        ],
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '料号', prop: 'type' },
          { label: '规则', prop: 'flag' },
          { label: '索引', prop: 'subscript' }
        ],

        addFormData: {
          type: '',
          flag: '',
          subscript: ''
        },
        addFormRules: {
          type: [{ required: true, message: '料号不能为空', trigger: 'blur' }],
          flag: [{ required: true, message: '规则不能为空', trigger: 'blur' }],
          subscript: [
            { required: true, message: '索引不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value <= 0 || value >= 100) {
                  callback(new Error('索引为整数，不可输入非数字'))
                } else {
                  callback()
                }
              }
            }
          ]
        },
        updateFormRules: {
          type: [{ required: true, message: '料号不能为空', trigger: 'blur' }],
          flag: [{ required: true, message: '规则不能为空', trigger: 'blur' }],
          subscript: [
            { required: true, message: '索引不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value <= 0 || value >= 100) {
                  callback(new Error('索引为整数，不可输入非数字'))
                } else {
                  callback()
                }
              }
            }
          ]
        }
      }
    },
    computed: {
      addFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'type',
            label: '料号'
          },
          {
            itemType: 'input',
            prop: 'flag',
            label: '规则'
          },
          { itemType: 'input', prop: 'subscript', label: '索引' }
        ]
      },
      updateFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'type',
            label: '料号'
          },
          {
            itemType: 'input',
            prop: 'flag',
            label: '规则'
          },
          { itemType: 'input', prop: 'subscript', label: '索引' }
        ]
      }
    },
    mounted() {},
    methods: {
      operationChange(operation) {
        this.operation = operation
        console.log('operation:', operation)
      },
      delRow(data) {
        let param = {
          id: data.id
        }
        return del(param)
      }
    }
  }
</script>

<style scoped></style>
