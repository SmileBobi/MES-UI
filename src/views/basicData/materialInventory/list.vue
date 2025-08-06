<!--  物料基础管理 -->
<template>
  <div>
    <curd-page
      ref="curdPage"
      checkbox
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      @operationChange="operationChange"
      @onSelect="handleSelectionChange"
      :tableTitle="tableTitle"
      :add-form-config="addFormConfig"
      :add-form-data="addFormData"
      :add-form-rules="addFormRules"
      :add-function="addFunction"
      :add-form-slots="addFormSlots"
      :update-form-config="updateFormConfig"
      :update-form-rules="updateFormRules"
      :update-function="editFunction"
      :edit-form-slots="updateFormSlots"
      :update-btn-is-clickable="isClickable"
    >
      <template #more-actions>
        <el-row style="padding-left: 80px">
          <el-col :span="1" class="el_col_import">
            <custom-upload
              identifier="materialBillImport"
              template-file-name="物料清单模板文件"
            >
              <el-button>导入</el-button>
            </custom-upload>
          </el-col>
          <el-button @click="onOperation('check')">审核</el-button>
          <el-button @click="onOperation('noCheck')">反审核</el-button>
          <el-button @click="onOperation('del')">删除</el-button>
        </el-row>
      </template>
      <template v-slot:materialCode="scope">
        <filter-select
          v-model="addFormData.materialCode"
          v-if="operation === 'add'"
          :options="materialList"
          option-label="code"
          option-value="code"
        ></filter-select>
        <filter-select
          v-model="scope.form.materialCode"
          :options="materialList"
          v-if="operation === 'update'"
          option-label="code"
          option-value="code"
          :disabled="true"
        ></filter-select>
      </template>
      <template v-slot:tcoMaterialCode="scope">
        <filter-select
          v-model="addFormData.tcoMaterialCode"
          v-if="operation === 'add'"
          :options="materialList"
          option-label="code"
          option-value="code"
        ></filter-select>
        <filter-select
          v-model="scope.form.tcoMaterialCode"
          :options="materialList"
          v-if="operation === 'update'"
          option-label="code"
          option-value="code"
          :disabled="true"
        ></filter-select>
      </template>
    </curd-page>
    <custom-result
      :dialogVisible="resultVisible"
      :tableData="resultInfo.result"
      :tableColumns="resultTableColums"
      :success-total="resultInfo.successTotal"
      :fail-total="resultInfo.failTotal"
      @onClose="closeCustomResult"
    ></custom-result>
  </div>
</template>

<script>
  import { pageQuery, handle, add, edit } from '@/api/material/inventory'
  import { queryAll } from '@/api/material/material'
  import FilterSelect from '@/components/FilterSelect'
  export default {
    name: 'Material',
    components: {
      FilterSelect
    },
    data() {
      return {
        handleInfo: {
          type: 1,
          ids: []
        },
        resultInfo: {
          successTotal: 0,
          failTotal: 0,
          result: []
        },
        resultVisible: false,
        operation: '',
        materialList: [],
        tableTitle: '物料清单',
        pageQueryFunction: pageQuery,
        addFunction: add,
        editFunction: edit,
        queryFormData: {
          materialCode: '',
          materialName: '',
          billState: '',
          tcoMaterialCode: '',
          tcoMaterialName: ''
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'materialCode', placeholder: '物料编码' },
          { itemType: 'input', prop: 'materialName', placeholder: '物料名称' },
          {
            itemType: 'select',
            prop: 'billState',
            placeholder: '单据状态',
            enum: 'DOCUMENT_STATUS'
          },
          {
            itemType: 'input',
            prop: 'tcoMaterialCode',
            placeholder: 'TCO物料名称'
          },
          {
            itemType: 'input',
            prop: 'tcoMaterialName',
            placeholder: '物料名称'
          }
        ],
        tableColumns: [
          { label: '物料编码', prop: 'materialCode' },
          { label: '物料名称', prop: 'materialName' },
          { label: 'TCO料号', prop: 'tcoMaterialCode' },
          { label: 'TCO物料名称', prop: 'tcoMaterialName', width: 120 },
          { label: '用量', prop: 'dosage' },
          { label: '单位', prop: 'company' },
          { label: '单据状态', prop: 'billState', enumType: 'DOCUMENT_STATUS' },
          { label: '修改时间', prop: 'updateTime' },
          { label: '创建人', prop: 'createUser' },
          { label: '修改人', prop: 'updateUser' }
        ],
        resultTableColums: [
          { label: '操作', prop: 'operation', width: 160 },
          {
            label: '状态',
            prop: 'result',
            enumType: 'HANDLE_RESULT_STATUS',
            width: 80
          },
          { label: '信息', prop: 'info' }
        ],
        addFormSlots: [
          {
            slotName: 'materialCode',
            curdSlotName: 'materialCode'
          },
          {
            slotName: 'tcoMaterialCode',
            curdSlotName: 'tcoMaterialCode'
          }
        ],
        addFormData: {
          materialCode: '',
          tcoMaterialCode: '',
          dosage: ''
        },
        addFormRules: {
          materialCode: [
            { required: true, message: '物料料号不能为空', trigger: 'blur' }
          ],
          tcoMaterialCode: [
            { required: true, message: 'TCO料号不能为空', trigger: 'blur' }
          ],
          dosage: [
            { required: true, message: '用量不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^\d+(\.\d{1,8})?$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value < 0) {
                  callback(new Error('用量为数字，最多八位小数'))
                } else {
                  callback()
                }
              }
            }
          ]
        },
        updateFormSlots: [
          {
            slotName: 'materialCode',
            curdSlotName: 'materialCode'
          },
          {
            slotName: 'tcoMaterialCode',
            curdSlotName: 'tcoMaterialCode'
          }
        ],
        updateFormRules: {
          materialCode: [
            { required: true, message: '物料料号不能为空', trigger: 'blur' }
          ],
          tcoMaterialCode: [
            { required: true, message: 'TCO料号不能为空', trigger: 'blur' }
          ],
          dosage: [
            { required: true, message: '用量不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^\d+(\.\d{1,8})?$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value < 0) {
                  callback(new Error('用量为数字，最多八位小数'))
                } else {
                  callback()
                }
              }
            }
          ]
        },
        selectedMaterial: [] //选中的数据
      }
    },
    computed: {
      addFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'materialCode',
            label: '物料料号',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'tcoMaterialCode',
            label: 'TCO料号',
            placeholder: '请选择',
            hasSlot: true
          },
          { itemType: 'input', prop: 'dosage', label: '用量' },
          { itemType: 'input', prop: 'company', label: '单位' }
        ]
      },
      updateFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'materialCode',
            label: '物料料号',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'tcoMaterialCode',
            label: 'TCO料号',
            placeholder: '请选择',
            hasSlot: true
          },
          { itemType: 'input', prop: 'dosage', label: '用量' },
          { itemType: 'input', prop: 'company', label: '单位' }
        ]
      }
    },
    methods: {
      isClickable(val) {
        if (val.billState == 2) {
          return false
        }
        return true
      },
      operationChange(operation) {
        this.operation = operation
        console.log('operation:', operation)
      },
      closeCustomResult(val) {
        if (!val) {
          this.resultVisible = false
        }
      },
      delRow(data) {
        this.selectedMaterial = []
        this.selectedMaterial.push(data)
      },
      handleSelectionChange(val) {
        this.selectedMaterial = []
        this.selectedMaterial = val
      },
      async onOperation(type) {
        if (this.selectedMaterial.length <= 0) {
          this.$message.warning('请选择数据！')
          return
        }

        //审核
        if (type == 'check') {
          this.handleInfo.type = 1
        }

        //反审核
        if (type == 'noCheck') {
          this.handleInfo.type = 2
        }

        //删除
        if (type == 'del') {
          this.handleInfo.type = 3
        }
        this.handleInfo.ids = []

        await this.selectedMaterial.forEach((item, index) => {
          this.handleInfo.ids.push(item.id)
        })

        await handle(this.handleInfo)
          .then((res) => {
            if (res && res.success) {
              this.resultInfo = res.data
              this.$refs['curdPage'].query(this.queryFormData)
              this.resultVisible = true
            }
          })
          .catch((err) => {
            this.$message.error(err.message)
          })

        this.selectedMaterial = []
        this.handleInfo.ids = []
      },

      initMaterialList() {
        queryAll().then((res) => {
          this.materialList = res.data
        })
      }
    },
    mounted() {
      this.initMaterialList()
    }
  }
</script>

<style scoped>
  .el_col_import {
    margin-left: -68px;
  }
</style>
