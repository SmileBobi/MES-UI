<!--  机种每日目标产量管理 -->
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
        <batch-operate operation="删除"
                       :operation-function="delFunction"
                       identify-key="yieldId"
                       :param-list="batchOperateParamList"
                       @operation-complete="refresh"
        ></batch-operate>
        <batch-operate operation="审核"
                       :operation-function="auditFunction"
                       identify-key="yieldId"
                       :param-list="batchOperateParamList"
                       @operation-complete="refresh"
        ></batch-operate>
        <batch-operate operation="反审核"
                       :operation-function="cancelAuditFunction"
                       identify-key="yieldId"
                       :param-list="batchOperateParamList"
                       @operation-complete="refresh"
        ></batch-operate>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import {allMachineType} from "@/api/machineType"
  import {pageQuery, add, edit, audit, cancelAudit, del} from "@/api/targetYield";
  import BatchOperate from "@/components/BatchOperate";

  export default {
    name: "Factory",
    components: {BatchOperate},
    data() {
      return {
        operationWidth: '150',
        machineTypeList: [],//机种列表
        tableTitle: '机种每日目标产量列表',
        pageQueryFunction: pageQuery,
        addFunction: add,
        editFunction: edit,
        queryFormData: {
          yieldId: '',
          attendanceDateInterval: [],
          machineTypeName: '',
          shift: '',
          createTimeInterval: [],
          createNickname: ''
        },
        queryFormConfig: [
          {
            itemType: 'datePicker',
            prop: 'attendanceDateInterval',
            type: 'daterange',
            valueFormat: 'yyyy-MM-dd',
            startPlaceholder: '考勤开始时间',
            endPlaceholder: '考勤结束时间',
            span: 2
          },
          {itemType: 'input', prop: 'yieldId', placeholder: '单据编码'},
          {itemType: 'input', prop: 'machineTypeName', placeholder: '机种名称'},
          {itemType: 'select', prop: 'shift', placeholder: '班次', enum: 'SHIFT'},
          {itemType: 'input', prop: 'createNickname', placeholder: '创建人 '},
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '创建开始时间',
            endPlaceholder: '创建结束时间',
            span: 2
          },
        ],
        tableColumns: [
          {label: '单据编码', prop: 'yieldId'},
          {label: '考勤日期', prop: 'attendanceDate'},
          {label: '单据状态', prop: 'status', enumType: 'DOCUMENT_STATUS'},
          {label: '机种名称', prop: 'machineTypeName'},
          {label: '班次', prop: 'shift', enumType: 'SHIFT'},
          {label: '目标产量', prop: 'targetYield'},
          {label: '创建时间', prop: 'createTime'},
          {label: '创建人', prop: 'createUser'},
        ],
        addFormData: {
          attendanceDate: '',
          status: 2,
          machineTypeId: '',
          shift: '',
          targetYield: ''
        },
        addFormRules: {
          attendanceDate: [
            {required: true, message: '考勤日期不能为空', trigger: 'blur'}
          ],
          machineTypeId: [
            {required: true, message: '机种不能为空', trigger: 'blur'}
          ],
          shift: [
            {required: true, message: '班次不能为空', trigger: 'blur'}
          ],
          targetYield: [
            {required: true, message: '目标产量不能为空', trigger: 'blur'},
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value <= 0) {
                  callback(new Error('目标产量为大于0的整数，不可输入非数字'))
                } else {
                  callback()
                }
              }, trigger: 'blur'
            }
          ],
        },
        detailsFormConfig: [
          {itemType: 'input', prop: 'yieldId', label: '单据编码', disabled: true},
          {
            itemType: 'datePicker',
            type: 'date',
            prop: 'attendanceDate',
            label: '考勤日期',
            valueFormat: 'yyyy-MM-dd',
            disabled: true
          },
          {itemType: 'select', prop: 'status', label: '单据状态', enum: 'DOCUMENT_STATUS', disabled: true},
          {itemType: 'input', prop: 'machineTypeName', label: '机种', options: this.machineTypeList, disabled: true},
          {itemType: 'select', prop: 'shift', label: '班次', enum: 'SHIFT', disabled: true},
          {itemType: 'input', prop: 'targetYield', label: '目标产量', disabled: true},
          {itemType: 'input', prop: 'createUser', label: '创建人', disabled: true},
          {itemType: 'input', prop: 'createTime', label: '创建时间', disabled: true},
          {itemType: 'input', prop: 'checkUser', label: '审核人', disabled: true},
          {itemType: 'input', prop: 'checkTime', label: '审核时间', disabled: true},
          {itemType: 'input', prop: 'updateUser', label: '修改人', disabled: true},
          {itemType: 'input', prop: 'updateTime', label: '修改时间', disabled: true},
        ],
        updateFormRules: {
          attendanceDate: [
            {required: true, message: '考勤日期不能为空', trigger: 'blur'}
          ],
          machineTypeId: [
            {required: true, message: '机种不能为空', trigger: 'blur'}
          ],
          shift: [
            {required: true, message: '班次不能为空', trigger: 'blur'}
          ],
          targetYield: [
            {required: true, message: '目标产量不能为空', trigger: 'blur'},
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value <= 0) {
                  callback(new Error('目标产量为大于0的整数，不可输入非数字'))
                } else {
                  callback()
                }
              }, trigger: 'blur'
            }
          ],
        },
        selectedMaterial: [], //选中的数据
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
      addFormConfig() {
        return [{
          itemType: 'datePicker',
          type: 'date',
          prop: 'attendanceDate',
          label: '考勤日期',
          valueFormat: 'yyyy-MM-dd',
        },
          {itemType: 'select', prop: 'status', label: '单据状态', enum: 'DOCUMENT_STATUS', disabled: true},
          {itemType: 'select', prop: 'machineTypeId', label: '机种', options: this.machineTypeList},
          {itemType: 'select', prop: 'shift', label: '班次', enum: 'SHIFT'},
          {itemType: 'input', prop: 'targetYield', label: '目标产量'},
        ]
      },
      updateFormConfig() {
        return [
          {itemType: 'input', prop: 'yieldId', label: '单据编码', disabled: true},
          {
            itemType: 'datePicker',
            type: 'date',
            prop: 'attendanceDate',
            label: '考勤日期',
            valueFormat: 'yyyy-MM-dd',
          },
          {itemType: 'select', prop: 'status', label: '单据状态', enum: 'DOCUMENT_STATUS', disabled: true},
          {itemType: 'select', prop: 'machineTypeId', label: '机种', options: this.machineTypeList},
          {itemType: 'select', prop: 'shift', label: '班次', enum: 'SHIFT'},
          {itemType: 'input', prop: 'targetYield', label: '目标产量'},
        ]
      },
      batchOperateParamList() {
        if (this.selectedRows.length === 0) {
          return []
        } else {
          return this.selectedRows.map(item => {
            return {
              yieldId: item.yieldId
            }
          });
        }
      }
    },
    mounted() {
      this.initSelect()
    },
    methods: {
      initSelect() {
        allMachineType().then(data => {
          this.machineTypeList = data.data.map(item => {
            let disabled = item.status !== this.$enum.getEnumList('REVIEW_STATUS')[0].value
            return {
              label: item.name,
              value: item.machineTypeId,
              disabled
            }
          })
        })
      },
      isClickable(val) {
        if (val.status == 2) {
          return false
        }
        return true;
      },
      handleSelectionChange(val) {
        console.log('va', val)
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
