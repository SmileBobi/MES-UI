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
      :header-action="false"
      @operationChange="operationChange"
      :add-form-slots="addFormSlots"
      :edit-form-slots="updateFormSlots"
      :addFormColumn="1"
      :update-form-column="1"
      dialogWidth="450px"
      curdFormLabelWidth="100px"
      operation-width="150px"
      checkbox
      @onSelect="handleSelectionChange"
      :update-btn-is-clickable="isClickable"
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
          disabled
        ></filter-select>
      </template>
      <template #more-actions>
        <el-button @click="operationFun('check')">审核</el-button>
        <el-button @click="operationFun('noCheck')">反审核</el-button>
      </template>
      <template #more-operations="scope">
        <el-button
          :disabled="scope.row.status != 2"
          @click="onDel(scope.row, 'del')"
        >
          删除
        </el-button>
      </template>
    </curd-page>
    <custom-result
      :dialogVisible="resultVisible"
      :tableData="resultInfo.resultInfo"
      :tableColumns="resultTableColums"
      :success-total="resultInfo.successCount"
      :fail-total="resultInfo.failCount"
      @onClose="closeCustomResult"
    ></custom-result>
  </div>
</template>

<script>
  import {
    pageQuery,
    add,
    edit,
    del,
    batchHandle
  } from '@/api/tcoElectricalMeasurement'
  import FilterSelect from '@/components/FilterSelect'
  import { allMachineType } from '@/api/machineType'
  export default {
    components: { FilterSelect },
    data() {
      return {
        handleInfo: {
          operationType: 1,
          identifyingList: []
        },
        resultInfo: {
          successTotal: 0,
          failTotal: 0,
          result: []
        },
        resultVisible: false,
        equipmentList: [],
        pageQueryFunction: pageQuery,
        addFunction: add,
        editFunction: edit,
        operation: '',
        selectedMaterial: [],
        queryFormData: {
          createNickname: '',
          machineTypeName: '',
          status: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          {
            itemType: 'input',
            prop: 'machineTypeName',
            placeholder: '所属机种'
          },
          {
            itemType: 'select',
            prop: 'status',
            placeholder: '单据状态',
            enum: 'DOCUMENT_STATUS'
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
          { label: '所属机种', prop: 'machineTypeName' },
          { label: '电阻值上限', prop: 'resistanceUpperLimit' },
          { label: '电阻值下限', prop: 'resistanceLowerLimit' },
          { label: '状态', prop: 'status', enumType: 'REVIEW_STATUS' },
          { label: '操作人', prop: 'createUser' },
          { label: '操作时间', prop: 'createTime' }
        ],
        resultTableColums: [
          { label: '操作', prop: 'serialNumber', width: 160 },
          {
            label: '状态',
            prop: 'result',
            enumType: 'HANDLE_RESULT_STATUS',
            width: 80
          },
          { label: '信息', prop: 'message' }
        ],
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
        addFormData: {
          machineTypeName: '',
          resistanceLowerLimit: '',
          resistanceUpperLimit: ''
        },
        addFormRules: {
          machineTypeName: [
            { required: true, message: '机种编码不能为空', trigger: 'blur' }
          ],

          resistanceUpperLimit: [
            { required: true, message: '阻值上限不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^\d+(\.\d{1,2})?$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value)) {
                  callback(new Error('仅允许输入数字，小数点后最多2位'))
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ],
          resistanceLowerLimit: [
            { required: true, message: '阻值下限不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^\d+(\.\d{1,2})?$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value)) {
                  callback(new Error('仅允许输入数字，小数点后最多2位'))
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ]
        },
        updateFormRules: {
          machineTypeName: [
            { required: true, message: '机种编码不能为空', trigger: 'blur' }
          ],

          resistanceUpperLimit: [
            { required: true, message: '阻值上限不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^\d+(\.\d{1,2})?$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value)) {
                  callback(new Error('仅允许输入数字，小数点后最多2位'))
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ],
          resistanceLowerLimit: [
            { required: true, message: '阻值下限不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^\d+(\.\d{1,2})?$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value)) {
                  callback(new Error('仅允许输入数字，小数点后最多2位'))
                } else {
                  callback()
                }
              },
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
            itemType: 'select',
            prop: 'machineTypeName',
            label: '机种编码',
            hasSlot: true
          },

          {
            itemType: 'input',
            prop: 'resistanceUpperLimit',
            label: '阻值上限'
          },
          { itemType: 'input', prop: 'resistanceLowerLimit', label: '阻值下限' }
        ]
      },
      updateFormConfig() {
        return [
          {
            itemType: 'select',
            prop: 'machineTypeName',
            label: '机种编码',
            hasSlot: true
          },

          {
            itemType: 'input',
            prop: 'resistanceUpperLimit',
            label: '阻值上限'
          },
          { itemType: 'input', prop: 'resistanceLowerLimit', label: '阻值下限' }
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
      isClickable(val) {
        if (val.status == 2) {
          return false
        }
        return true
      },
      handleSelectionChange(val) {
        this.selectedMaterial = []
        this.selectedMaterial = val
      },
      async operationFun(type) {
        if (this.selectedMaterial.length <= 0) {
          this.$message.warning('请选择数据！')
          return
        }

        //审核
        if (type == 'check') {
          this.handleInfo.operationType = 10
        }

        //反审核
        if (type == 'noCheck') {
          this.handleInfo.operationType = 20
        }
        this.handleInfo.identifyingList = []

        await this.selectedMaterial.forEach((item, index) => {
          this.handleInfo.identifyingList.push(item.machineTypeName)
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

      onDel(row, type) {
        if (type === 'del') {
          this.$confirm('确定要删除吗？')
            .then(() => {
              let data = {
                id: row.id
              }
              del(data).then((res) => {
                if (res.success) {
                  this.$refs['curdPage'].query(this.queryFormData)
                  this.$message({
                    type: 'success',
                    message: '操作成功!'
                  })
                }
              })
            })
            .catch(() => {})
        } else {
          window.open(row.fileAddress, '_blamk')
        }
      },
      closeCustomResult(val) {
        if (!val) {
          this.resultVisible = false
        }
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
