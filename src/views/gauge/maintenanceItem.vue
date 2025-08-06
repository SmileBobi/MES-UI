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
  import { pageQuery, add, del } from '@/api/maintenanceItem'
  export default {
    data() {
      return {
        pageQueryFunction: pageQuery,
        addFunction: add,
        queryFormData: {
          content: '',
          createNickname: ''
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'content', placeholder: '维修项内容' },
          { itemType: 'input', prop: 'createNickname', placeholder: '创建人' }
        ],
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '维修项内容', prop: 'content' },
          { label: '创建时间', prop: 'createTime' },
          { label: '创建人', prop: 'createUserName' }
        ],

        addFormData: {
          content: ''
        },
        addFormRules: {
          content: [
            { required: true, message: '维修项内容必填', trigger: 'blur' }
          ]
        }
      }
    },
    computed: {
      addFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'content',
            label: '维修项内容'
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
