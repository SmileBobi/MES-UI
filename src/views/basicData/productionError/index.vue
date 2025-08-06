<!--  生产异常原因管理 -->
<template>
  <div>
    <curd-page
      ref="curdPage"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :headerAction="false"
      checkbox
      @onSelect="handleSelectionChange"
      :tableTitle="tableTitle"
      :add-form-config="addFormConfig"
      :add-form-data="addFormData"
      :add-form-rules="addFormRules"
      :add-function="addFunction"
      :update-form-config="updateFormConfig"
      :update-form-rules="updateFormRules"
      :update-function="editFunction"
      :details-form-config="detailsFormConfig"
      :update-btn-is-clickable="isClickable"
      :operation-width="operationWidth"
      dialog-width="1000px"
    >
      <template #more-actions>
        <batch-operate
          operation="删除"
          :operation-function="delFunction"
          identify-key="errorCode"
          :param-list="batchOperateParamList"
          @operation-complete="refresh"
        ></batch-operate>
        <batch-operate
          operation="审核"
          :operation-function="auditFunction"
          identify-key="errorCode"
          :param-list="batchOperateParamList"
          @operation-complete="refresh"
        ></batch-operate>
        <batch-operate
          operation="反审核"
          :operation-function="cancelAuditFunction"
          identify-key="errorCode"
          :param-list="batchOperateParamList"
          @operation-complete="refresh"
        ></batch-operate>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import {
    pageQuery,
    add,
    edit,
    audit,
    cancelAudit,
    del
  } from '@/api/productionError'
  import BatchOperate from '@/components/BatchOperate'

  export default {
    name: 'Factory',
    components: { BatchOperate },
    data() {
      return {
        operationWidth: '150',
        tableTitle: '生产异常列表',
        pageQueryFunction: pageQuery,
        addFunction: add,
        editFunction: edit,
        queryFormData: {
          errorCode: '',
          errorReason: '',
          status: '',
          createTimeInterval: [],
          createNickname: ''
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'errorCode', placeholder: '异常编码' },
          { itemType: 'input', prop: 'errorReason', placeholder: '异常原因' },
          {
            itemType: 'select',
            prop: 'status',
            placeholder: '单据状态',
            enum: 'DOCUMENT_STATUS'
          },
          { itemType: 'input', prop: 'createNickname', placeholder: '创建人 ' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '创建开始时间',
            endPlaceholder: '创建结束时间',
            span: 2
          }
        ],
        tableColumns: [
          { label: '异常编码', prop: 'errorCode' },
          { label: '异常原因', prop: 'errorReason' },
          { label: '单据状态', prop: 'status', enumType: 'DOCUMENT_STATUS' },
          { label: '创建时间', prop: 'createTime' },
          { label: '创建人', prop: 'createUser' }
        ],
        addFormData: {
          errorCode: '',
          errorReason: ''
        },
        addFormRules: {
          errorCode: [
            { required: true, message: '不能为空', trigger: 'blur' },
            { max: 20, message: '不能超过20位', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                //正则只允许数字和字母
                let numReg = /^[A-Za-z0-9]+$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value)) {
                  callback(new Error('不可输入非字母数字'))
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ],
          errorReason: [
            { required: true, message: '异常原因不能为空', trigger: 'blur' },
            { max: 100, message: '异常原因不能超过100位', trigger: 'blur' }
          ]
        },
        addFormConfig: [
          { itemType: 'input', prop: 'errorCode', label: '异常编码' },
          { itemType: 'input', prop: 'errorReason', label: '异常原因' }
        ],
        detailsFormConfig: [
          {
            itemType: 'input',
            prop: 'errorCode',
            label: '单据编码',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'errorReason',
            label: '异常原因',
            disabled: true
          },
          {
            itemType: 'select',
            prop: 'status',
            label: '单据状态',
            enum: 'DOCUMENT_STATUS',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'createUser',
            label: '创建人',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'createTime',
            label: '创建时间',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'checkUser',
            label: '审核人',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'checkTime',
            label: '审核时间',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'updateUser',
            label: '修改人',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'updateTime',
            label: '修改时间',
            disabled: true
          }
        ],
        updateFormRules: {
          errorReason: [
            { required: true, message: '异常原因不能为空', trigger: 'blur' },
            { max: 100, message: '异常原因不能超过100位', trigger: 'blur' }
          ]
        },
        updateFormConfig: [
          {
            itemType: 'input',
            prop: 'errorCode',
            label: '单据编码',
            disabled: true
          },
          { itemType: 'input', prop: 'errorReason', label: '异常原因' },
          {
            itemType: 'select',
            prop: 'status',
            label: '单据状态',
            enum: 'DOCUMENT_STATUS',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'createUser',
            label: '创建人',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'createTime',
            label: '创建时间',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'checkUser',
            label: '审核人',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'checkTime',
            label: '审核时间',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'updateUser',
            label: '修改人',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'updateTime',
            label: '修改时间',
            disabled: true
          }
        ],
        selectedMaterial: [], //选中的数据
        /********** 审核 **********/
        auditFunction: audit,
        /********** 删除 **********/
        delFunction: del,
        /********** 反审核 **********/
        cancelAuditFunction: cancelAudit,
        /******* 查询结果展示 ********/
        selectedRows: []
      }
    },
    computed: {
      batchOperateParamList() {
        if (this.selectedRows.length === 0) {
          return []
        } else {
          return this.selectedRows.map((item) => {
            return {
              errorCode: item.errorCode
            }
          })
        }
      }
    },
    mounted() {},
    methods: {
      isClickable(val) {
        if (val.status == 2) {
          return false
        }
        return true
      },
      handleSelectionChange(val) {
        this.selectedRows = val
      },
      refresh() {
        this.$refs.curdPage.query(this.queryFormData)
      }
    }
  }
</script>

<style scoped></style>
