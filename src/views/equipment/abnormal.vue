<template>
  <div>
    <curd-page
      ref="pageRef"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :curd-form-label-width="curdFormLabelWidth"
      :add-form-config="addFormConfig"
      :add-form-data="addFormData"
      :add-form-rules="addFormRules"
      :add-function="addFunction"
      :details-form-config="detailsFormConfig"
      :del-function="delRow"
      :add-form-slots="addFormSlots"
    >
      <template v-slot:equipmentId>
        <filter-select
          v-model="addFormData.equipmentId"
          :options="equipmentList"
          option-label="label"
          option-value="value"
        ></filter-select>
      </template>
      <template v-slot:warningAppearance>
        <el-input
          type="textarea"
          :rows="2"
          v-model="addFormData.warningAppearance"
        ></el-input>
      </template>
      <template v-slot:warningTime>
        <el-date-picker
          style="width: 100%"
          v-model="addFormData.warningTime"
          type="datetime"
          placeholder="选择日期时间"
          valueFormat="yyyy-MM-dd HH:mm:ss"
        ></el-date-picker>
      </template>
      <template v-slot:warningReason>
        <el-input
          type="textarea"
          :rows="2"
          v-model="addFormData.warningReason"
        ></el-input>
      </template>
      <template v-slot:warningSolution>
        <el-input
          type="textarea"
          :rows="2"
          v-model="addFormData.warningSolution"
        ></el-input>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery, add } from '@/api/abnormal'
  import { listAvailable } from '@/api/equipment'
  import FilterSelect from '@/components/FilterSelect'

  export default {
    components: {
      FilterSelect
    },
    data() {
      return {
        curdFormLabelWidth: '120px',
        equipmentList: [],
        pageQueryFunction: pageQuery,
        addFunction: add,
        queryFormData: {
          equipmentId: '',
          equipmentName: '',
          warningType: '',
          createUserName: '',
          createTimeInterval: [],
          warningTimeInterval: []
        },
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '设备编号', prop: 'equipmentId', width: 120 },
          { label: '设备名称', prop: 'equipmentName' },
          { label: '异常类型', prop: 'warningType', enumType: 'WARNING_TYPE' },
          { label: '异常编码', prop: 'warningCode' },
          { label: '异常现象', prop: 'warningAppearance' },
          { label: '异常原因', prop: 'warningReason' },
          { label: '解决方式', prop: 'warningSolution' },
          { label: '异常时间', prop: 'warningTime' },
          { label: '操作员', prop: 'createUser' },
          { label: '操作时间', prop: 'createTime' }
        ],
        addFormData: {
          equipmentId: '',
          warningAppearance: '',
          warningReason: '',
          warningSolution: ''
        },
        addFormSlots: [
          {
            slotName: 'equipmentId',
            curdSlotName: 'equipmentId'
          },
          {
            slotName: 'warningAppearance',
            curdSlotName: 'warningAppearance'
          },
          {
            slotName: 'warningReason',
            curdSlotName: 'warningReason'
          },
          {
            slotName: 'warningSolution',
            curdSlotName: 'warningSolution'
          },
          {
            slotName: 'warningTime',
            curdSlotName: 'warningTime'
          }
        ]
      }
    },
    computed: {
      queryFormConfig() {
        return [
          { itemType: 'input', prop: 'equipmentId', placeholder: '设备编号' },
          { itemType: 'input', prop: 'equipmentName', placeholder: '设备名称' },
          {
            itemType: 'select',
            prop: 'warningType',
            placeholder: '异常类型',
            enum: 'WARNING_TYPE'
          },

          { itemType: 'input', prop: 'createUserName', placeholder: '操作员' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '异常开始时间',
            endPlaceholder: '异常结束时间'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '操作开始时间',
            endPlaceholder: '操作结束时间'
          }
        ]
      },
      detailsFormConfig() {
        return [
          {
            itemType: 'text',
            prop: '',
            label: '请求参数'
          },
          {
            itemType: 'text',
            prop: '',
            label: '返回参数'
          },

          {
            itemType: 'text',
            prop: '',
            label: '异常描述'
          }
        ]
      },
      addFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'equipmentId',
            label: '设备编号',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'warningTime',
            label: '异常时间',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'warningAppearance',
            label: '异常现象',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'warningReason',
            label: '异常原因',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'warningSolution',
            label: '解决方式',
            hasSlot: true
          }
        ]
      },
      addFormRules() {
        return {
          equipmentId: [
            { required: true, message: '设备编号不能为空', trigger: 'blur' }
          ],
          warningAppearance: [
            { required: true, message: '异常现象不能为空', trigger: 'blur' }
          ],

          warningTime: [
            { required: true, message: '异常时间不能为空', trigger: 'blur' }
          ],
          warningSolution: [
            {
              required: true,
              message: '解决方式不能为空',
              trigger: 'blur'
            }
          ]
        }
      }
    },
    mounted() {
      this.allEquipmentList()
    },
    methods: {
      allEquipmentList() {
        listAvailable().then((data) => {
          this.equipmentList = data.data.map((item) => {
            return {
              label: item.equipmentId,
              value: item.equipmentId
            }
          })
        })
      }
    }
  }
</script>

<style scoped></style>
