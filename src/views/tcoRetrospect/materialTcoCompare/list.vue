<template>
  <div>
    <curd-page
      ref="curdPage"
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
      @operationChange="operationChange"
      :add-form-slots="addFormSlots"
      :edit-form-slots="updateFormSlots"
      :checkbox="true"
      @onSelect="checkboxSelect"
      :update-btn-is-clickable="isClickable"
      curdFormLabelWidth="120px"
    >
      <template #more-actions>
        <el-row style="margin-left: 10px">
          <el-button @click="operation('check')">审核</el-button>
          <el-button @click="operation('noCheck')">反审核</el-button>
          <!-- <el-button @click="operation('del')">删除</el-button> -->
        </el-row>
      </template>

      <template v-slot:code="scope">
        <filter-select
          v-model="addFormData.code"
          :options="materialList"
          option-label="code"
          option-value="code"
          v-if="operationType === 'add'"
        ></filter-select>
        <filter-select
          :disabled="true"
          v-model="scope.form.code"
          :options="materialList"
          option-label="code"
          option-value="code"
          v-if="operationType === 'update'"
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
  import { queryAll } from '@/api/material/material'
  import {
    pageQuery,
    add,
    edit,
    del,
    batchHandle
  } from '@/api/materialTcoCompare'
  import FilterSelect from '@/components/FilterSelect'
  export default {
    components: { FilterSelect },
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
        operationType: '',
        resultVisible: false,
        selectedMaterial: [], //选中的数据
        materialList: [],
        pageQueryFunction: pageQuery,
        batchHandleFun: batchHandle,
        addFunction: add,
        editFunction: edit,
        queryFormData: {
          code: '',
          name: '',
          billState: null,
          model: ''
        },
        tableColumns: [
          { label: '成品料号', prop: 'code', width: 100 },
          { label: '物料名称', prop: 'name' },
          { label: 'TCO型号', prop: 'model' },
          { label: '条码限制长度', prop: 'length' },
          {
            label: '审核状态',
            prop: 'billState',
            enumType: 'REVIEW_STATUS',
            width: 100
          },
          { label: '操作时间', prop: 'createTime' },
          { label: '创建人', prop: 'createUser' },
          { label: '修改人', prop: 'updateUser' }
        ],
        addFormData: {
          code: '',
          model: ''
        },
        addFormRules: {
          code: [
            { required: true, message: '成品料号不能为空', trigger: 'blur' }
          ],
          model: [
            { required: true, message: 'TCO型号不能为空', trigger: 'blur' }
          ],
          length: [
            { required: true, trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value <= 0 || value >= 100) {
                  callback(
                    new Error('条码限制长度为0到100之间整数，不可输入非数字')
                  )
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ]
        },
        addFormSlots: [
          {
            slotName: 'code',
            curdSlotName: 'code'
          }
        ],
        updateFormSlots: [
          {
            slotName: 'code',
            curdSlotName: 'code'
          }
        ],
        updateFormRules: {
          code: [
            { required: true, message: '成品料号不能为空', trigger: 'blur' }
          ],
          model: [
            { required: true, message: 'TCO型号不能为空', trigger: 'blur' }
          ],
          length: [
            { required: true, trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value <= 0 || value >= 100) {
                  callback(
                    new Error('条码限制长度为0到100之间整数，不可输入非数字')
                  )
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ]
        },
        resultTableColums: [
          { label: '操作', prop: 'operation', width: 160 },
          {
            label: '状态',
            prop: 'result',
            enumType: 'HANDLE_RESULT_STATUS',
            width: 80
          },
          { label: '信息', prop: 'info' }
        ]
      }
    },
    computed: {
      updateFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'code',
            label: '成品料号',
            hasSlot: true
          },

          { itemType: 'input', prop: 'model', label: 'TCO型号' },
          { itemType: 'input', prop: 'length', label: '条码限制长度' }
        ]
      },

      addFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'code',
            label: '成品料号',
            hasSlot: true
          },
          { itemType: 'input', prop: 'model', label: 'TCO型号' },
          { itemType: 'input', prop: 'length', label: '条码限制长度' }
        ]
      },
      queryFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'code',
            placeholder: '成品料号'
          },
          { itemType: 'input', prop: 'name', placeholder: '物料名称' },
          {
            itemType: 'select',
            prop: 'billState',
            placeholder: '审核状态',
            enum: 'REVIEW_STATUS'
          },
          {
            itemType: 'input',
            prop: 'model',
            placeholder: 'TCO型号'
          }
        ]
      }
    },
    mounted() {
      this.initMaterialList()
    },
    methods: {
      isClickable(val) {
        if (val.billState == 2) {
          return false
        }
        return true
      },
      checkboxSelect(data) {
        this.selectedMaterial = []
        this.selectedMaterial = data
      },
      async operation(type) {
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

        await batchHandle(this.handleInfo)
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
      closeCustomResult(val) {
        if (!val) {
          this.resultVisible = false
        }
      },
      operationChange(operation) {
        this.operationType = operation
        console.log('operation:', operation)
      },

      initMaterialList() {
        queryAll().then((res) => {
          this.materialList = res.data
        })
      },
      delRow(data) {
        this.selectedMaterial = []
        this.selectedMaterial.push(data)
        this.operation('del')
      }
    }
  }
</script>

<style scoped></style>
