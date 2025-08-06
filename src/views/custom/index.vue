<template>
  <div>
    <curd-page
      ref="curdPage"
      :table-columns="tableColumns"
      :tableTitle="tableTitle"
      checkbox
      @onSelect="handleSelectionChange"
      :query-function="pageQueryFunction"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :add-form-config="addFormConfig"
      :add-form-data="addFormData"
      :add-form-rules="addFormRules"
      :add-function="addFunction"
      :update-form-config="updateFormConfig"
      :update-form-rules="updateFormRules"
      :update-function="editFunction"
      :operation-width="operationWidth"
      :update-btn-is-clickable="isClickable"
    >
      <template #more-actions>
        <batch-operate operation="审核"
                       :operation-function="auditFunction"
                       identify-key="code"
                       :param-list="batchOperateParamList"
                       @operation-complete="refresh"
        ></batch-operate>
        <batch-operate operation="反审核"
                       :operation-function="cancelAuditFunction"
                       identify-key="code"
                       :param-list="batchOperateParamList"
                       @operation-complete="refresh"
        ></batch-operate>
        <batch-operate operation="删除"
                       :operation-function="delRow"
                       identify-key="code"
                       :param-list="batchOperateParamList"
                       @operation-complete="refresh"
        ></batch-operate>
      </template>
    </curd-page>
  </div>
</template>

<script>
import {pageQuery, add, del, cancelAudit, audit, edit} from "@/api/custom"
import BatchOperate from "@/components/BatchOperate";

export default {
  name: "custom",
  components: {BatchOperate},
  data() {
    return {
      operationWidth: '150',
      tableTitle: '客户列表',
      pageQueryFunction: pageQuery,
      addFunction: add,
      editFunction: edit,
      queryFormData: {
        customId: '',
        status: '',
        createNickname: '',
        createTimeInterval: []
      },
      tableColumns: [
        {label: '单据编号', prop: 'code'},
        {label: '客户编码', prop: 'customId'},
        {label: '单据状态', prop: 'status', enumType: 'DOCUMENT_STATUS'},
        {label: '创建时间', prop: 'createTime'},
        {label: '创建人', prop: 'createUser'}
      ],
      addFormData: {
        customId: ''
      },
      addFormRules: {
        customId: [
          {required: true, message: '客户编码不能为空', trigger: 'blur'},
          {max: 8, message: '客户编码不能超过8位', trigger: 'blur'}
        ],
      },
      updateFormRules: {
        customId: [
          {required: true, message: '客户编码不能为空', trigger: 'blur'},
          {max: 8, message: '客户编码不能超过8位', trigger: 'blur'}
        ]
      },
      /********** 审核 **********/
      auditFunction: audit,
      /********** 删除 **********/
      delFunction: del,
      /********** 反审核 **********/
      cancelAuditFunction: cancelAudit,
      /******* 查询结果展示 ********/
      selectedRows: [],
    }
  },
  computed: {
    batchOperateParamList() {
      if (this.selectedRows.length === 0) {
        return []
      } else {
        return this.selectedRows.map(item => {
          return {
            code: item.code
          }
        });
      }
    },
    queryFormConfig() {
      return [
        {itemType: 'input', prop: 'customId', placeholder: '客户编码'},
        {itemType: 'select', prop: 'status', placeholder: '单据状态', enum: 'DOCUMENT_STATUS'},
        {itemType: 'input', prop: 'createNickname', placeholder: '创建人'},
        {
          itemType: 'datePicker',
          prop: 'createTimeInterval',
          type: 'datetimerange',
          valueFormat: 'yyyy-MM-dd HH:mm:ss',
          startPlaceholder: '创建开始时间',
          endPlaceholder: '创建结束时间'
        }
      ]
    },
    addFormConfig() {
      return [
        {itemType: 'input', prop: 'customId', label: '客户编码'}
      ]
    },
    updateFormConfig() {
      return [
        {itemType: 'input', prop: 'customId', label: '客户编码'},
      ]
    },
  },
  methods: {
    delRow(data) {
      let param = {
        'code': data.code
      }
      return del(param)
    },
    isClickable(val) {
      if (val.status == 2) {
        return false
      }
      return true;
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

<style scoped>

</style>
