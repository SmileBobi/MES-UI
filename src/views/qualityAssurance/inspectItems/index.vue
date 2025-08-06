<template>
  <div>
    <curd-page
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
      :del-function="delRow"
      @operationChange="operationChange"
      operation-width="150px"
    ></curd-page>
  </div>
</template>

<script>
  import {
    pageQuery,
    add,
    edit,
    del
  } from '@/api/qualityAssurance/inspectItems'
  export default {
    data() {
      return {
        pageQueryFunction: pageQuery,
        addFunction: add,
        operation: '',
        materialList: [],
        procedureList: [],
        queryFormData: {
          inspectCode: '',
          inspectName: '',
          createNickname: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'inspectCode', placeholder: '编码' },
          { itemType: 'input', prop: 'inspectName', placeholder: '检验项' },
          {
            itemType: 'input',
            prop: 'createNickname',
            placeholder: '操作人'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ],
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '编码', prop: 'inspectCode' },
          { label: '检验项', prop: 'inspectName' },
          { label: '操作时间', prop: 'createTime' },
          { label: '操作人', prop: 'createUser' }
        ],

        addFormData: {
          materialCode: ''
        },
        addFormRules: {
          inspectName: [
            { required: true, message: '检验项必填', trigger: 'blur' }
          ]
        },
        updateFormRules: {
          inspectName: [
            { required: true, message: '检验项必填', trigger: 'blur' }
          ]
        }
      }
    },
    computed: {
      addFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'inspectCode',
            label: '编码',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'inspectName',
            label: '检验项'
          }
        ]
      },
      updateFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'inspectCode',
            label: '编码',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'inspectName',
            label: '检验项'
          }
        ]
      }
    },
    mounted() {},
    methods: {
      operationChange(operation) {
        this.operation = operation
        if (operation == 'add') {
          this.addFormData.materialCode = ''
        }
        console.log('operation:', operation)
      },
      delRow(data) {
        let param = {
          id: data.id
        }
        return del(param)
      },
      editFunction(data) {
        return edit(data)
      }
    }
  }
</script>

<style>
  .messageBox .el-message-box__content {
    border-top: 1px solid #ebeef5;
    border-bottom: 1px solid #ebeef5;
    height: 50px;
  }
  .el-message-box__message p {
    line-height: 50px;
  }
  .messageBox .el-message-box__btns {
    padding: 20px 15px 0;
  }
</style>
