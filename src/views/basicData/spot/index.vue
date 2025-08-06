<!--   -->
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
      :del-function="delRow"
      curdFormLabelWidth="100px"
      @operationChange="operationChange"
      operation-width="150px"
    ></curd-page>
  </div>
</template>

<script>
  import { pageQuery, add, del } from '@/api/spot'
  export default {
    data() {
      return {
        pageQueryFunction: pageQuery,
        addFunction: add,
        queryFormData: {
          spotCheckType: '',
          content: '',
          createNickname: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          {
            itemType: 'select',
            prop: 'spotCheckType',
            enum: 'SPOT_TYPE',
            placeholder: '点检类别'
          },
          { itemType: 'input', prop: 'content', placeholder: '点检项内容' },
          { itemType: 'input', prop: 'createNickname', placeholder: '创建人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            span: 1
          }
        ],
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '点检类别', prop: 'spotCheckType', enumType: 'SPOT_TYPE' },
          { label: '点检项', prop: 'content' },
          { label: '创建时间', prop: 'createTime' },
          { label: '创建人', prop: 'createUserName' }
        ],

        addFormData: {
          content: '',
          spotCheckType: ''
        },
        addFormRules: {
          spotCheckType: [
            { required: true, message: '点检类别必填', trigger: 'blur' }
          ],
          content: [
            { required: true, message: '点检项内容必填', trigger: 'blur' }
          ]
        }
      }
    },
    computed: {
      addFormConfig() {
        return [
          {
            itemType: 'select',
            prop: 'spotCheckType',
            label: '点检类别',
            enum: 'SPOT_TYPE'
          },
          {
            itemType: 'input',
            prop: 'content',
            label: '点检项'
          }
        ]
      }
    },
    mounted() {},
    methods: {
      operationChange(operation) {
        this.operation = operation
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
