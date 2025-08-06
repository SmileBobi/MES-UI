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
      @operationChange="operationChange"
      :update-form-config="updateFormConfig"
      :update-form-rules="updateFormRules"
      :update-function="editFunction"
      :del-function="delRow"
      :add-form-slots="addFormSlots"
      :edit-form-slots="updateFormSlots"
    >
      <template v-slot:deviceId="scope">
        <filter-select
          v-model="addFormData.deviceId"
          v-if="operation === 'add'"
          :options="materialList"
          option-label="equipmentId"
          option-value="equipmentId"
        ></filter-select>
        <filter-select
          v-model="scope.form.deviceId"
          :options="materialList"
          v-if="operation === 'update'"
          option-label="equipmentId"
          option-value="equipmentId"
        ></filter-select>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery, add, edit, del } from '@/api/downtime/comparison'
  import { queryAllEqu } from '@/api/equipment'
  import FilterSelect from '@/components/FilterSelect'
  export default {
    name: 'Factory',
    components: { FilterSelect },
    data() {
      return {
        operation: '',
        pageQueryFunction: pageQuery,
        addFunction: add,
        editFunction: edit,
        materialList: [],
        queryFormData: {
          deviceId: '',
          machineType: '',
          code: '',
          description: ''
        },
        queryFormConfig: [
          {
            itemType: 'input',
            prop: 'deviceId',
            placeholder: '设备编码'
          },
          { itemType: 'input', prop: 'machineType', placeholder: '机种' },
          { itemType: 'input', prop: 'code', placeholder: '宕机编码' },
          {
            itemType: 'input',
            prop: 'description',
            placeholder: '宕机注释'
          }
        ],
        tableColumns: [
          { label: '设备编码', prop: 'deviceId' },
          { label: '宕机编码', prop: 'code' },
          { label: '宕机注释', prop: 'description' },
          { label: '最后修改时间', prop: 'updateTime' },
          { label: '修改人', prop: 'updateUser' }
        ],

        addFormSlots: [
          {
            slotName: 'deviceId',
            curdSlotName: 'deviceId'
          }
        ],
        updateFormSlots: [
          {
            slotName: 'deviceId',
            curdSlotName: 'deviceId'
          }
        ],
        addFormData: {
          deviceId: '',
          code: '',
          description: ''
        },
        addFormRules: {
          deviceId: [
            {
              required: true,
              message: '设备编码不能为空',
              trigger: 'blur'
            }
          ],
          code: [
            {
              required: true,
              message: '宕机编码不能为空',
              trigger: 'blur'
            }
          ],
          description: [
            {
              required: true,
              message: '宕机注释不能为空',
              trigger: 'blur'
            }
          ]
        },

        updateFormRules: {
          deviceId: [
            { required: true, message: '设备编码不能为空', trigger: 'blur' }
          ],
          code: [
            { required: true, message: '宕机编码不能为空', trigger: 'blur' }
          ],
          description: [
            {
              required: true,
              message: '宕机注释不能为空',
              trigger: 'blur'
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
            prop: 'deviceId',
            label: '设备编码',
            placeholder: '请选择',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'code',
            label: '宕机编码',
            placeholder: '请选择'
          },
          {
            itemType: 'input',
            prop: 'description',
            label: '宕机注释',
            placeholder: '请输入'
          }
        ]
      },
      updateFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'deviceId',
            placeholder: '请选择',
            label: '设备编码',
            hasSlot: true
          },
          { itemType: 'input', prop: 'code', label: '宕机编码' },
          { itemType: 'input', prop: 'description', label: '宕机注释' }
        ]
      }
    },
    methods: {
      operationChange(operation) {
        this.operation = operation
        console.log('operation:', operation)
      },
      initMaterialList() {
        queryAllEqu().then((res) => {
          console.log(res.data)
          this.materialList = res.data
        })
      },
      delRow(data) {
        let param = {
          id: data.id
        }
        return del(param)
      }
    },
    mounted() {
      this.initMaterialList()
    }
  }
</script>

<style scoped></style>
