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
      <template v-slot:produceCode="scope">
        <filter-select
          v-model="addFormData.produceCode"
          v-if="operation === 'add'"
          :options="procedureList"
          option-label="workProcedureName"
          option-value="workProcedureCode"
        ></filter-select>
        <filter-select
          v-model="scope.form.produceCode"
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
  import {
    pageQuery,
    add,
    edit,
    del,
    queryAllProcedure
  } from '@/api/qualityAssurance/pullControl'
  import FilterSelect from '@/components/FilterSelect'
  import { queryAll } from '@/api/material/material'
  export default {
    components: { FilterSelect },
    data() {
      return {
        pageQueryFunction: pageQuery,
        addFunction: add,
        operation: '',
        materialList: [],
        procedureList: [],
        queryFormData: {
          materialCode: '',
          produce: '',
          standard: '',
          machineNumber: '',
          inspector: '',
          createNickname: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'materialCode', placeholder: '物料编码' },
          { itemType: 'input', prop: 'produce', placeholder: '制造站别' },
          { itemType: 'input', prop: 'standard', placeholder: '拉力标准' },
          { itemType: 'input', prop: 'machineNumber', placeholder: '机器编号' },
          { itemType: 'input', prop: 'inspector', placeholder: '检验员' },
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
          { label: '物料编码', prop: 'materialCode' },
          { label: '制造站别', prop: 'produce' },
          { label: '拉力标准', prop: 'standard' },
          { label: '标准名称', prop: 'standardName' },
          { label: '规格', prop: 'norms' },
          { label: '规格上限', prop: 'normsUpperLimit' },
          { label: '规格中心', prop: 'normsCore' },
          { label: '规格下限', prop: 'normsLowerLimit' },
          { label: '生产单位', prop: 'productionUnit' },
          { label: '机器编号', prop: 'machineNumber' },
          { label: '检验员', prop: 'inspector' },
          { label: '抽样数量', prop: 'samplingQuantity' },
          { label: '点位数', prop: 'pointNumber' },
          { label: '操作时间', prop: 'createTime' },
          { label: '操作人', prop: 'createUser' }
        ],
        addFormSlots: [
          {
            slotName: 'materialCode',
            curdSlotName: 'materialCode'
          },
          {
            slotName: 'produceCode',
            curdSlotName: 'produceCode'
          }
        ],
        updateFormSlots: [
          {
            slotName: 'materialCode',
            curdSlotName: 'materialCode'
          },
          {
            slotName: 'produceCode',
            curdSlotName: 'produceCode'
          }
        ],
        addFormData: {
          materialCode: '',
          produceCode: '',
          standard: '',
          standardName: '',
          norms: '',
          normsUpperLimit: '',
          normsCore: '',
          normsLowerLimit: '',
          productionUnit: '',
          machineNumber: '',
          inspector: '',
          samplingQuantity: 1,
          pointNumber: ''
        },
        editMaterialCode: '',
        addFormRules: {
          materialCode: [
            { required: true, message: '物料编号必填', trigger: 'blur' }
          ],
          produceCode: [
            { required: true, message: '制造站别必填', trigger: 'blur' }
          ],
          standard: [
            { required: true, message: '拉力标准必填', trigger: 'blur' }
          ],
          standardName: [
            { required: true, message: '标准名称必填', trigger: 'blur' }
          ],
          norms: [
            { required: true, message: '规格必填', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^\d+(\.\d{1,4})?$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value < 0) {
                  callback(new Error('规格为数字，最多四位小数'))
                } else {
                  callback()
                }
              }
            }
          ],
          normsUpperLimit: [
            { required: true, message: '规格上限必填', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^\d+(\.\d{1,4})?$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value < 0) {
                  callback(new Error('规格上限为数字，最多四位小数'))
                } else {
                  callback()
                }
              }
            }
          ],
          normsCore: [
            { required: true, message: '规格中心必填', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^\d+(\.\d{1,4})?$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value < 0) {
                  callback(new Error('规格中心为数字，最多四位小数'))
                } else {
                  callback()
                }
              }
            }
          ],
          normsLowerLimit: [
            { required: true, message: '规格下限必填', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^\d+(\.\d{1,4})?$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value < 0) {
                  callback(new Error('规格下限为数字，最多四位小数'))
                } else {
                  callback()
                }
              }
            }
          ],
          productionUnit: [
            { required: true, message: '生产单位必填', trigger: 'blur' }
          ],
          pointNumber: [
            { required: true, message: '点位数必填', trigger: 'blur' }
          ]
        },
        updateFormRules: {
          materialCode: [
            { required: true, message: '物料编号必填', trigger: 'blur' }
          ],
          produceCode: [
            { required: true, message: '制造站别必填', trigger: 'blur' }
          ],
          standard: [
            { required: true, message: '拉力标准必填', trigger: 'blur' }
          ],
          standardName: [
            { required: true, message: '标准名称必填', trigger: 'blur' }
          ],
          norms: [
            { required: true, message: '规格必填', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^\d+(\.\d{1,4})?$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value < 0) {
                  callback(new Error('规格为数字，最多四位小数'))
                } else {
                  callback()
                }
              }
            }
          ],
          normsUpperLimit: [
            { required: true, message: '规格上限必填', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^\d+(\.\d{1,4})?$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value < 0) {
                  callback(new Error('规格上限为数字，最多四位小数'))
                } else {
                  callback()
                }
              }
            }
          ],
          normsCore: [
            { required: true, message: '规格中心必填', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^\d+(\.\d{1,4})?$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value < 0) {
                  callback(new Error('规格中心为数字，最多四位小数'))
                } else {
                  callback()
                }
              }
            }
          ],
          normsLowerLimit: [
            { required: true, message: '规格下限必填', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^\d+(\.\d{1,4})?$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value < 0) {
                  callback(new Error('规格下限为数字，最多四位小数'))
                } else {
                  callback()
                }
              }
            }
          ],
          productionUnit: [
            { required: true, message: '生产单位必填', trigger: 'blur' }
          ],
          pointNumber: [
            { required: true, message: '点位数必填', trigger: 'blur' }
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
            prop: 'produceCode',
            label: '制造站别',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'standard',
            label: '拉力标准'
          },
          {
            itemType: 'input',
            prop: 'standardName',
            label: '标准名称'
          },
          {
            itemType: 'input',
            prop: 'norms',
            label: '规格'
          },
          {
            itemType: 'input',
            prop: 'normsUpperLimit',
            label: '规格上限'
          },
          {
            itemType: 'input',
            prop: 'normsCore',
            label: '规格中心'
          },
          {
            itemType: 'input',
            prop: 'normsLowerLimit',
            label: '规格下限'
          },
          {
            itemType: 'input',
            prop: 'productionUnit',
            label: '生产单位'
          },
          {
            itemType: 'input',
            prop: 'machineNumber',
            label: '机器编号'
          },
          {
            itemType: 'input',
            prop: 'inspector',
            label: '检验员'
          },
          {
            itemType: 'input',
            prop: 'samplingQuantity',
            label: '抽样数量',
            disabled: true
          },
          {
            itemType: 'select',
            prop: 'pointNumber',
            label: '点位数',
            enum: 'POINT_NUMBER'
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
            prop: 'produceCode',
            label: '制造站别',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'standard',
            label: '拉力标准'
          },
          {
            itemType: 'input',
            prop: 'standardName',
            label: '标准名称'
          },
          {
            itemType: 'input',
            prop: 'norms',
            label: '规格'
          },
          {
            itemType: 'input',
            prop: 'normsUpperLimit',
            label: '规格上限'
          },
          {
            itemType: 'input',
            prop: 'normsCore',
            label: '规格中心'
          },
          {
            itemType: 'input',
            prop: 'normsLowerLimit',
            label: '规格下限'
          },
          {
            itemType: 'input',
            prop: 'productionUnit',
            label: '生产单位'
          },
          {
            itemType: 'input',
            prop: 'machineNumber',
            label: '机器编号'
          },
          {
            itemType: 'input',
            prop: 'inspector',
            label: '检验员'
          },
          {
            itemType: 'input',
            prop: 'samplingQuantity',
            label: '抽样数量',
            disabled: true
          },
          {
            itemType: 'select',
            prop: 'pointNumber',
            label: '点位数',
            enum: 'POINT_NUMBER'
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
          this.addFormData.produceCode = ''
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
          this.addFormData.produceCode = ''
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
