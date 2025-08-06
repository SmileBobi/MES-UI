<template>
  <div>
    <curd-page
      ref="pageRef"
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
      :add-form-slots="addFormSlots"
      :edit-form-slots="updateFormSlots"
      :del-function="delRow"
      @operationChange="operationChange"
    >
      <template v-slot:machineTypeName="scope">
        <filter-select
          v-model="addFormData.machineTypeName"
          v-if="operation === 'add'"
          :options="equipmentList"
          option-label="label"
          option-value="value"
        ></filter-select>
        <filter-select
          v-model="scope.form.machineTypeName"
          :options="equipmentList"
          v-if="operation === 'update'"
          option-label="label"
          option-value="value"
        ></filter-select>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery, add, edit, del } from '@/api/skillExam/skillRange'
  import { listAvailable } from '@/api/machineType'
  import FilterSelect from '@/components/FilterSelect'
  export default {
    name: 'Factory',
    components: { FilterSelect },
    data() {
      return {
        pageQueryFunction: pageQuery,
        addFunction: add,
        editFunction: edit,
        operation: '',
        queryFormData: {
          scopeId: '',
          machineTypeName: '',
          scopeName: '',
          createNickname: '',
          createTimeInterval: []
        },
        equipmentList: [],
        queryFormConfig: [
          {
            itemType: 'input',
            prop: 'scopeId',
            placeholder: '范围编码'
          },
          { itemType: 'input', prop: 'machineTypeName', placeholder: '机种' },
          { itemType: 'input', prop: 'scopeName', placeholder: '范围名称' },
          { itemType: 'input', prop: 'createNickname', placeholder: '创建人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ],
        tableColumns: [
          { label: '范围编码', prop: 'scopeId' },
          { label: '机种', prop: 'machineTypeName' },
          { label: '范围名称', prop: 'scopeName' },
          { label: '创建人', prop: 'createUser' },
          { label: '创建时间', prop: 'createTime' }
        ],
        addFormData: {
          machineTypeName: '',
          scopeName: ''
        },
        addFormRules: {
          scopeName: [
            {
              required: true,
              message: '范围名称不能为空',
              trigger: 'blur'
            }
          ],
          machineTypeName: [
            { required: true, message: '机种不能为空', trigger: 'blur' }
          ]
        },
        addFormSlots: [
          {
            slotName: 'machineTypeName',
            curdSlotName: 'machineTypeName'
          }
        ],
        updateFormSlots: [
          {
            slotName: 'machineTypeName',
            curdSlotName: 'machineTypeName'
          }
        ],
        updateFormRules: {
          machineTypeName: [
            { required: true, message: '机种不能为空', trigger: 'blur' }
          ],
          scopeName: [
            { required: true, message: '范围名称不能为空', trigger: 'blur' }
          ]
        }
      }
    },
    computed: {
      addFormConfig() {
        return [
          {
            itemType: 'select',
            prop: 'machineTypeName',
            label: '机种',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'scopeName',
            label: '范围名称',
            placeholder: '请输入'
          }
        ]
      },
      updateFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'scopeId',
            label: '范围编码',
            disabled: true
          },
          {
            itemType: 'select',
            prop: 'machineTypeName',
            label: '机种',
            hasSlot: true
          },
          { itemType: 'input', prop: 'scopeName', label: '范围名称' }
        ]
      }
    },
    mounted() {
      this.allEquipmentList()
    },
    methods: {
      operationChange(operation) {
        this.operation = operation
      },
      allEquipmentList() {
        listAvailable().then((data) => {
          this.equipmentList = data.data.map((item) => {
            return {
              label: item.name,
              value: item.name
            }
          })
        })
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
