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
      :update-form-config="updateFormConfig"
      :update-form-rules="updateFormRules"
      :update-function="editFunction"
      :del-function="delRow"
      :addFormColumn="2"
      :update-form-column="2"
      dialogWidth="850px"
      curdFormLabelWidth="110px"
      @operationChange="operationChange"
      :add-form-slots="addFormSlots"
      :edit-form-slots="updateFormSlots"
      operation-width="150px"
    >
      <template v-slot:materialCode="scope">
        <filter-select
          v-model="addFormData.materialCode"
          v-if="operation === 'add'"
          :options="materialList"
          option-label="code"
          option-value="code"
          @change="getProduce()"
        ></filter-select>
        <filter-select
          v-model="scope.form.materialCode"
          :options="materialList"
          v-if="operation === 'update'"
          option-label="code"
          option-value="code"
          :disabled="true"
          @change="getProduce()"
        ></filter-select>
      </template>
      <template v-slot:workProcedureCode="scope">
        <filter-select
          v-model="addFormData.workProcedureCode"
          v-if="operation === 'add'"
          :options="procedureList"
          option-label="workProcedureName"
          option-value="workProcedureCode"
        ></filter-select>
        <filter-select
          v-model="scope.form.workProcedureCode"
          :options="procedureList"
          v-if="operation === 'update'"
          option-label="workProcedureName"
          option-value="workProcedureCode"
        ></filter-select>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery, add, edit, del } from '@/api/qualityAssurance/processRule'
  import FilterSelect from '@/components/FilterSelect'
  import { queryAll } from '@/api/material/material'
  import { queryAllProcedure } from '@/api/qualityAssurance/sizeControl'
  import { isNum } from '@/utils/validate'
  export default {
    components: { FilterSelect },
    data() {
      const isNumber = (rule, value, callback) => {
        if (!isNum(value)) {
          callback(new Error('只能为数字，最多两位小数'))
        } else {
          callback()
        }
      }
      return {
        pageQueryFunction: pageQuery,
        addFunction: add,
        operation: '',
        materialList: [],
        procedureList: [],
        queryFormData: {
          materialCode: '',
          workProcedureName: '',
          createNickname: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'materialCode', placeholder: '厂内料号' },
          {
            itemType: 'input',
            prop: 'workProcedureName',
            placeholder: '管制内容'
          },
          {
            itemType: 'input',
            prop: 'createNickname',
            placeholder: '操作人'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ],
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '厂内料号', prop: 'materialCode' },
          { label: '管制内容', prop: 'workProcedureName' },
          { label: '规格（mm）', prop: 'specificationValue' },
          { label: '公差（mm）', prop: 'tolerance' },
          { label: '规格说明', prop: 'description' },
          { label: '操作时间', prop: 'createTime' },
          { label: '操作人', prop: 'createUser' }
        ],
        addFormSlots: [
          {
            slotName: 'materialCode',
            curdSlotName: 'materialCode'
          },
          {
            slotName: 'workProcedureCode',
            curdSlotName: 'workProcedureCode'
          }
        ],
        updateFormSlots: [
          {
            slotName: 'materialCode',
            curdSlotName: 'materialCode'
          },
          {
            slotName: 'workProcedureCode',
            curdSlotName: 'workProcedureCode'
          }
        ],
        addFormData: {
          materialCode: '',
          workProcedureCode: '',
          specificationValue: '',
          tolerance: '',
          description: ''
        },
        editMaterialCode: '',
        addFormRules: {
          materialCode: [
            { required: true, message: '物料编号必填', trigger: 'blur' }
          ],
          workProcedureCode: [
            { required: true, message: '管制内容必填', trigger: 'blur' }
          ],
          specificationValue: [
            { required: true, message: '规格值必填', trigger: 'blur' },
            {
              trigger: 'blur',
              validator: isNumber
            }
          ],
          tolerance: [
            { required: true, message: '公差必填', trigger: 'blur' },
            {
              trigger: 'blur',
              validator: isNumber
            }
          ],
          description: [
            { required: true, message: '规格说明必填', trigger: 'blur' }
          ]
        },
        updateFormRules: {
          materialCode: [
            { required: true, message: '物料编号必填', trigger: 'blur' }
          ],
          workProcedureCode: [
            { required: true, message: '管制内容必填', trigger: 'blur' }
          ],
          specificationValue: [
            { required: true, message: '规格值必填', trigger: 'blur' },
            {
              trigger: 'blur',
              validator: isNumber
            }
          ],
          tolerance: [
            { required: true, message: '公差必填', trigger: 'blur' },
            {
              trigger: 'blur',
              validator: isNumber
            }
          ],
          description: [
            { required: true, message: '规格说明必填', trigger: 'blur' }
          ]
        }
      }
    },
    computed: {
      addFormConfig() {
        return [
          {
            itemType: 'select',
            prop: 'materialCode',
            label: '物料编号',
            hasSlot: true
          },
          {
            itemType: 'select',
            prop: 'workProcedureCode',
            label: '管制内容',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'specificationValue',
            label: '规格值'
          },
          {
            itemType: 'input',
            prop: 'tolerance',
            label: '公差'
          },
          {
            itemType: 'input',
            prop: 'description',
            label: '规格说明'
          }
        ]
      },
      updateFormConfig() {
        return [
          {
            itemType: 'select',
            prop: 'materialCode',
            label: '物料编号',
            hasSlot: true
          },
          {
            itemType: 'select',
            prop: 'workProcedureCode',
            label: '管制内容',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'specificationValue',
            label: '规格值'
          },
          {
            itemType: 'input',
            prop: 'tolerance',
            label: '公差'
          },
          {
            itemType: 'input',
            prop: 'description',
            label: '规格说明'
          }
        ]
      }
    },
    mounted() {
      this.initMaterialList()
    },
    methods: {
      operationChange(operation, row) {
        this.operation = operation
        if (operation == 'add') {
          this.addFormData.materialCode = ''
          this.addFormData.workProcedureName = ''
        } else {
          this.editMaterialCode = row.materialCode
          this.getProduce()
        }
        console.log('operation:', operation)
      },
      delRow(data) {
        let param = {
          id: data.id
        }
        return del(param)
      },
      editFunction(data) {
        return edit(data)
      },
      initMaterialList() {
        queryAll().then((res) => {
          this.materialList = res.data
        })
      },
      getProduce() {
        if (this.operation == 'add') {
          this.addFormData.workProcedureCode = ''
          let data = {
            materialCode: this.addFormData.materialCode
          }
          queryAllProcedure(data).then((res) => {
            this.procedureList = res.data
          })
        } else {
          let data = {
            materialCode: this.editMaterialCode
          }
          queryAllProcedure(data).then((res) => {
            this.procedureList = res.data
          })
        }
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
