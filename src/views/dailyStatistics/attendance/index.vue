<!--机种每日出勤列表-->
<template>
  <div>
    <curd-page
      ref="curdPage"
      :table-columns="tableColumns"
      :query-function="queryFunction"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :add-form-column="3"
      :add-form-config="addFormConfig"
      :add-form-data="addFormData"
      :add-form-rules="addFormRules"
      :add-form-slots="[{slotName: 'machineTypeId', curdSlotName: 'machineNameIdSlot'}]"
      :add-function="addFunction"
      dialog-width="1000px"
      @onSelect="handleSelect"
      :show-operation="false"
      checkbox
    >
      <template #machineNameIdSlot>
        <machine-type-select @onSelect="handleMachineTypeSelected">
          <el-input v-model="addFormData.machineTypeName"></el-input>
        </machine-type-select>
      </template>
      <template #more-actions>
        <batch-operate operation="删除"
                       :operation-function="delFunction"
                       identify-key="attendanceId"
                       :param-list="batchOperateParamList"
                       @operation-complete="refresh"
        ></batch-operate>
        <batch-operate operation="审核"
                       :operation-function="auditFunction"
                       identify-key="attendanceId"
                       :param-list="batchOperateParamList"
                       @operation-complete="refresh"
        ></batch-operate>
        <batch-operate operation="反审核"
                       :operation-function="cancelAuditFunction"
                       identify-key="attendanceId"
                       :param-list="batchOperateParamList"
                       @operation-complete="refresh"
        ></batch-operate>
      </template>
    </curd-page>
  </div>
</template>

<script>
import {pageQuery, add, del, audit, cancelAudit} from "@/api/modelsAttendance"
import BatchOperate from "@/components/BatchOperate";
import MachineTypeSelect from "@/views/select/MachineTypeSelect";

export default {
  name: "index",
  components: {MachineTypeSelect, BatchOperate},
  data() {
    let validateActualNum = (rule, value, callback) => {
      if (value > this.addFormData.supposedNum) {
        callback(new Error('实到不能大于应到'))
      } else {
        callback()
      }
    }
    return {
      /******* 机种考勤查询 **********/
      queryFunction: pageQuery,
      queryFormData: {
        "attendanceDateInterval": [],
        "createTimeInterval": [],
        "createUsername": "",
        "machineTypeName": "",
        "shift": ""
      },
      queryFormConfig: [
        {
          itemType: 'datePicker',
          prop: 'attendanceDateInterval',
          type: 'daterange',
          valueFormat: 'yyyy-MM-dd',
          startPlaceholder: '考勤开始日期',
          endPlaceholder: '考勤结束日期'
        },
        {itemType: 'input', prop: 'machineTypeName', placeholder: '机种名称'},
        {itemType: 'select', prop: 'shift', placeholder: '班次', enum: 'SHIFT'},
        {
          itemType: 'datePicker',
          prop: 'createTimeInterval',
          type: 'datetimerange',
          valueFormat: 'yyyy-MM-dd HH:mm:ss',
          startPlaceholder: '创建开始时间',
          endPlaceholder: '创建结束时间'
        },
        {itemType: 'input', prop: 'createUsername', placeholder: '创建人'},
      ],
      /******* 查询结果展示 ********/
      selectedRows: [],
      tableColumns: [
        {label: '单据编号', prop: 'attendanceId'},
        {label: '考勤日期', prop: 'attendanceDate'},
        {label: '单据状态', prop: 'status', enumType: 'REVIEW_STATUS'},
        {label: '机种名称', prop: 'machineTypeName'},
        {label: '班次', prop: 'shift', enumType: 'SHIFT'},
        {label: '应到', prop: 'supposedNum'},
        {label: '实到', prop: 'actualNum'},
        {label: '创建时间', prop: 'createTime'},
        {label: '创建人', prop: 'createUserNickname'}
      ],
      /******** 新增配置 **********/
      addFunction: add,
      addFormConfig: [
        {itemType: 'title', value: '基本信息'},
        {itemType: 'datePicker', type: 'date', prop: 'attendanceDate', label: '考勤日期', valueFormat: 'yyyy-MM-dd'},
        {itemType: 'input', prop: 'machineTypeId', label: '机种名称', hasSlot: true},
        {itemType: 'select', prop: 'shift', label: '班次', enum: 'SHIFT'},
        {itemType: 'input', prop: 'supposedNum', label: '应到', type: 'int'},
        {itemType: 'input', prop: 'actualNum', label: '实到', type: 'int'},
        {itemType: 'select', prop: 'status', enum: 'REVIEW_STATUS', label: '单据状态', disabled: true, placeholder: ''},
        {itemType: 'title', value: '其他'},
        {itemType: 'input', prop: 'createUser', label: '创建人', disabled: true},
        {itemType: 'input', prop: 'createTime', label: '创建时间', disabled: true},
        {itemType: 'input', prop: 'updateUser', label: '修改人', disabled: true},
        {itemType: 'input', prop: 'updateTime', label: '修改时间', disabled: true},
        {itemType: 'input', prop: 'auditor', label: '审核人', disabled: true},
        {itemType: 'input', prop: 'auditTime', label: '审核时间', disabled: true},
      ],
      addFormData: {
        actualNum: undefined,
        attendanceDate: "",
        machineTypeId: "",
        machineTypeName: "",
        shift: "",
        supposedNum: undefined
      },
      addFormRules: {
        date: [
          {required: true, message: '考勤日期不能为空', trigger: 'blur'}
        ],
        machineTypeId: [
          {required: true, message: '机种必选', trigger: 'change'}
        ],
        shift: [
          {required: true, message: '班次必选', trigger: 'blur'}
        ],
        supposedNum: [
          {required: true, message: '应到不能为空', trigger: 'blur'}
        ],
        actualNum: [
          {required: true, message: '实到不能为空', trigger: 'blur'},
          {validator: validateActualNum, trigger: 'blur'}
        ]
      },
      /********** 审核 **********/
      auditFunction: audit,
      /********** 删除 **********/
      delFunction: del,
      /********** 反审核 **********/
      cancelAuditFunction: cancelAudit
    }
  },
  computed: {
    batchOperateParamList() {
      if (this.selectedRows.length === 0) {
        return []
      } else {
        return this.selectedRows.map(item => {
          return {
            attendanceId: item.attendanceId
          }
        });
      }
    }
  },
  methods: {
    handleMachineTypeSelected(val) {
      this.addFormData.machineTypeId = val.machineTypeId
      this.addFormData.machineTypeName = val.name
    },
    handleSelect(val) {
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
