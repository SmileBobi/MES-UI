<template>
  <div>
    <curd-page
      ref="rolePage"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :add-form-config="addFormConfig"
      :add-form-data="addFormData"
      :add-form-rules="addFormRules"
      :add-function="addFunction"
      :header-action="false"
      :del-function="delRow"
      @operationChange="operationChange"
      :add-form-slots="addFormSlots"
      :addFormColumn="1"
      dialogWidth="450px"
      curdFormLabelWidth="100px"
      operation-width="150px"
      export-identifier="TcoGaugeMachineExport"
      export-file-name="TCO治具与机种关联数据"
    >
      <template #more-actions>
        <custom-upload
          identifier="TcoGaugeMachineImport"
          template-file-name="TCO治具与机种关联模板文件"
        >
          <el-button style="margin-left: 10px">导入</el-button>
        </custom-upload>
      </template>
      <template v-slot:gaugeCode>
        <filter-select
          v-model="addFormData.gaugeCode"
          v-if="operation === 'add'"
          :options="gaugeList"
          option-label="gaugeCode"
          option-value="gaugeCode"
        ></filter-select>
      </template>
      <template v-slot:machineTypeName>
        <filter-select
          v-model="addFormData.machineTypeName"
          v-if="operation === 'add'"
          :options="equipmentList"
          option-label="label"
          option-value="value"
        ></filter-select>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { listAvailableGauge } from '@/api/gauge'
  import { pageQuery, add, del } from '@/api/tcorelation'
  import FilterSelect from '@/components/FilterSelect'
  import { allMachineType } from '@/api/machineType'
  export default {
    components: { FilterSelect },
    data() {
      return {
        equipmentList: [],
        pageQueryFunction: pageQuery,
        addFunction: add,
        operation: '',
        gaugeList: [],
        queryFormData: {
          machineTypeName: '',
          gaugeCode: '',
          createNickname: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          {
            itemType: 'input',
            prop: 'gaugeCode',
            placeholder: '治具编码'
          },
          {
            itemType: 'input',
            prop: 'machineTypeName',
            placeholder: '机种'
          },
          { itemType: 'input', prop: 'createNickname', placeholder: '操作人' },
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
          { label: '治具编码', prop: 'gaugeCode' },
          { label: '治具名称', prop: 'gaugeName' },
          { label: '机种', prop: 'machineTypeName' },
          { label: '操作人', prop: 'createUser' },
          { label: '操作时间', prop: 'createTime' }
        ],
        addFormSlots: [
          {
            slotName: 'gaugeCode',
            curdSlotName: 'gaugeCode'
          },
          {
            slotName: 'machineTypeName',
            curdSlotName: 'machineTypeName'
          }
        ],

        addFormData: {
          machineTypeId: '',
          resistanceLowerLimit: '',
          resistanceUpperLimit: ''
        },
        addFormRules: {
          gaugeCode: [
            { required: true, message: '治具不能为空', trigger: 'blur' }
          ],
          machineTypeName: [
            { required: true, message: '机种不能为空', trigger: 'blur' }
          ]
        }
      }
    },
    computed: {
      addFormConfig() {
        return [
          {
            itemType: 'select',
            prop: 'gaugeCode',
            label: '治具编码',
            hasSlot: true
          },
          {
            itemType: 'select',
            prop: 'machineTypeName',
            label: '机种',
            hasSlot: true
          }
        ]
      }
    },
    mounted() {
      this.listAvailable()
      this.allEquipmentList()
    },
    methods: {
      operationChange(operation) {
        this.operation = operation
      },
      delRow(data) {
        let param = {
          id: data.id
        }
        return del(param)
      },
      listAvailable() {
        listAvailableGauge().then((res) => {
          this.gaugeList = res.data
        })
      },
      allEquipmentList() {
        allMachineType().then((data) => {
          this.equipmentList = data.data.map((item) => {
            return {
              label: item.name,
              value: item.name
            }
          })
        })
      }
    }
  }
</script>

<style scoped></style>
