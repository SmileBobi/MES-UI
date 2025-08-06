<!--  客户物料对照 -->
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
      <template v-slot:code="scope">
        <filter-select
          v-model="addFormData.code"
          v-if="operation === 'add'"
          :options="materialList"
          option-label="code"
          option-value="code"
        ></filter-select>
        <filter-select
          v-model="scope.form.code"
          :options="materialList"
          v-if="operation === 'update'"
          option-label="code"
          option-value="code"
        ></filter-select>
      </template>
      <template v-slot:batchNum="scope">
        <el-select
          ref="statusRef"
          v-model="addFormData.batchNum"
          v-if="operation === 'add'"
          @change="batchNumChange"
          style="width: 270px"
        >
          <el-option
            v-for="item in batchNumList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
        <el-select
          ref="statusRef"
          v-model="scope.form.batchNum"
          v-if="operation === 'update'"
          @change="batchNumChange"
          style="width: 270px"
        >
          <el-option
            v-for="item in batchNumList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
        <el-input
          style="width: 0px"
          hidden
          v-if="operation === 'update'"
          :disabled="getDayDisabled(scope.form.batchNum)"
        ></el-input>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery, add, edit, del } from '@/api/materialBatch'
  import FilterSelect from '@/components/FilterSelect'
  import { queryAll } from '@/api/material/material'
  export default {
    components: { FilterSelect },
    data() {
      const validNumber = (rule, value, callback) => {
        if (value !== '') {
          const rule = /^[0-9]+$/
          if (!rule.test(value)) {
            callback(new Error('点位数只支持正整数！'))
          } else {
            callback()
          }
        }
      }
      return {
        pageQueryFunction: pageQuery,
        addFunction: add,
        operation: '',
        batchNumList: [{ value: 1 }, { value: 2 }, { value: 3 }],
        batchNum: 0,
        materialList: [],
        queryFormData: {
          code: '',
          name: '',
          updateUser: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'code', placeholder: '物料编码' },
          { itemType: 'input', prop: 'name', placeholder: '物料名称' },
          {
            itemType: 'input',
            prop: 'updateUser',
            placeholder: '修改人'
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
          { label: '物料编码', prop: 'code' },
          { label: '物料名称', prop: 'name' },
          { label: '批次数', prop: 'batchNum' },
          { label: '批次1名称', prop: 'batch1Name' },
          { label: '批次2名称', prop: 'batch2Name' },
          { label: '批次3名称', prop: 'batch3Name' },
          {
            label: '扣料方式',
            prop: 'deductType',
            enumType: 'DEDUCT_TYPE'
          },
          {
            label: '是否停机清料',
            prop: 'isShutdown',
            enumType: 'YN'
          },
          { label: '点位数', prop: 'dotNumber' },
          { label: '操作时间', prop: 'updateTime' },
          { label: '创建人', prop: 'createUser' },
          { label: '修改人', prop: 'updateUser' }
        ],
        addFormSlots: [
          {
            slotName: 'code',
            curdSlotName: 'code'
          },
          {
            slotName: 'batchNum',
            curdSlotName: 'batchNum'
          }
        ],
        updateFormSlots: [
          {
            slotName: 'code',
            curdSlotName: 'code'
          },
          {
            slotName: 'batchNum',
            curdSlotName: 'batchNum'
          }
        ],
        addFormData: {
          code: '',
          deductType: '',
          batchNum: '',
          batch1Name: '',
          batch2Name: '',
          batch3Name: '',
          isShutdown: '',
          dotNumber: ''
        },

        addFormRules: {
          code: [{ required: true, message: '物料编号必填', trigger: 'blur' }],
          deductType: [
            { required: true, message: '扣料方式必填', trigger: 'blur' }
          ],
          isShutdown: [
            { required: true, message: '是否停机清料必填', trigger: 'blur' }
          ],
          dotNumber: [
            { required: true, message: '点位数必填', trigger: 'blur' },
            { validator: validNumber, trigger: 'blur' }
          ],
          batchNum: [
            { required: true, message: '批次数必填', trigger: 'blur' }
          ],
          batch1Name: [
            { required: true, message: '批次1必填', trigger: 'blur' }
          ],
          batch2Name: [
            { required: true, message: '批次2必填', trigger: 'blur' }
          ],
          batch3Name: [
            { required: true, message: '批次3必填', trigger: 'blur' }
          ]
        },
        updateFormRules: {
          code: [{ required: true, message: '物料名称必填', trigger: 'blur' }],
          deductType: [
            { required: true, message: '扣料方式必填', trigger: 'blur' }
          ],
          isShutdown: [
            { required: true, message: '是否停机清料必填', trigger: 'blur' }
          ],
          dotNumber: [
            { required: true, message: '点位数必填', trigger: 'blur' },
            { validator: validNumber, trigger: 'blur' }
          ],
          batchNum: [
            { required: true, message: '批次数必填', trigger: 'blur' }
          ],
          batch1Name: [
            { required: true, message: '批次1必填', trigger: 'blur' }
          ],
          batch2Name: [
            { required: true, message: '批次2必填', trigger: 'blur' }
          ],
          batch3Name: [
            { required: true, message: '批次3必填', trigger: 'blur' }
          ]
        }
      }
    },
    computed: {
      addFormConfig() {
        if (this.batchNum == 1) {
          return [
            {
              itemType: 'select',
              prop: 'code',
              label: '物料编号',
              hasSlot: true
            },
            {
              itemType: 'select',
              prop: 'deductType',
              label: '扣料方式',
              enum: 'DEDUCT_TYPE'
            },
            {
              itemType: 'select',
              prop: 'isShutdown',
              label: '是否停机清料',
              enum: 'YN'
            },
            {
              itemType: 'input',
              prop: 'dotNumber',
              label: '点位数',
              type: 'int'
            },
            {
              itemType: 'input',
              prop: 'batchNum',
              label: '批次数',
              hasSlot: true
            },
            {
              itemType: 'input',
              prop: 'batch1Name',
              label: '批次1名称'
            }
          ]
        } else if (this.batchNum == 2) {
          return [
            {
              itemType: 'select',
              prop: 'code',
              label: '物料编号',
              hasSlot: true
            },
            {
              itemType: 'select',
              prop: 'deductType',
              label: '扣料方式',
              enum: 'DEDUCT_TYPE'
            },
            {
              itemType: 'select',
              prop: 'isShutdown',
              label: '是否停机清料',
              enum: 'YN'
            },
            {
              itemType: 'input',
              prop: 'dotNumber',
              label: '点位数'
            },
            {
              itemType: 'input',
              prop: 'batchNum',
              label: '批次数',
              hasSlot: true
            },
            {
              itemType: 'input',
              prop: 'batch1Name',
              label: '批次1名称'
            },
            {
              itemType: 'input',
              prop: 'batch2Name',
              label: '批次2名称'
            }
          ]
        } else if (this.batchNum == 3) {
          return [
            {
              itemType: 'select',
              prop: 'code',
              label: '物料编号',
              hasSlot: true
            },
            {
              itemType: 'select',
              prop: 'deductType',
              label: '扣料方式',
              enum: 'DEDUCT_TYPE'
            },
            {
              itemType: 'select',
              prop: 'isShutdown',
              label: '是否停机清料',
              enum: 'YN'
            },
            {
              itemType: 'input',
              prop: 'dotNumber',
              label: '点位数'
            },
            {
              itemType: 'input',
              prop: 'batchNum',
              label: '批次数',
              hasSlot: true
            },
            {
              itemType: 'input',
              prop: 'batch1Name',
              label: '批次1名称'
            },
            {
              itemType: 'input',
              prop: 'batch2Name',
              label: '批次2名称'
            },
            {
              itemType: 'input',
              prop: 'batch3Name',
              label: '批次3名称'
            }
          ]
        } else {
          return [
            {
              itemType: 'select',
              prop: 'code',
              label: '物料编号',
              hasSlot: true
            },
            {
              itemType: 'select',
              prop: 'deductType',
              label: '扣料方式',
              enum: 'DEDUCT_TYPE'
            },
            {
              itemType: 'select',
              prop: 'isShutdown',
              label: '是否停机清料',
              enum: 'YN'
            },
            {
              itemType: 'input',
              prop: 'dotNumber',
              label: '点位数'
            },
            {
              itemType: 'input',
              prop: 'batchNum',
              label: '批次数',
              hasSlot: true
            }
          ]
        }
      },
      updateFormConfig() {
        if (this.batchNum == 1) {
          return [
            {
              itemType: 'select',
              prop: 'code',
              label: '物料编号',
              hasSlot: true
            },
            {
              itemType: 'select',
              prop: 'deductType',
              label: '扣料方式',
              enum: 'DEDUCT_TYPE'
            },
            {
              itemType: 'select',
              prop: 'isShutdown',
              label: '是否停机清料',
              enum: 'YN'
            },
            {
              itemType: 'input',
              prop: 'dotNumber',
              label: '点位数'
            },
            {
              itemType: 'input',
              prop: 'batchNum',
              label: '批次数',
              hasSlot: true
            },
            {
              itemType: 'input',
              prop: 'batch1Name',
              label: '批次1名称'
            }
          ]
        } else if (this.batchNum == 2) {
          return [
            {
              itemType: 'select',
              prop: 'code',
              label: '物料编号',
              hasSlot: true
            },
            {
              itemType: 'select',
              prop: 'deductType',
              label: '扣料方式',
              enum: 'DEDUCT_TYPE'
            },
            {
              itemType: 'select',
              prop: 'isShutdown',
              label: '是否停机清料',
              enum: 'YN'
            },
            {
              itemType: 'input',
              prop: 'dotNumber',
              label: '点位数'
            },
            {
              itemType: 'input',
              prop: 'batchNum',
              label: '批次数',
              hasSlot: true
            },
            {
              itemType: 'input',
              prop: 'batch1Name',
              label: '批次1名称'
            },
            {
              itemType: 'input',
              prop: 'batch2Name',
              label: '批次2名称'
            }
          ]
        } else if (this.batchNum == 3) {
          return [
            {
              itemType: 'select',
              prop: 'code',
              label: '物料编号',
              hasSlot: true
            },
            {
              itemType: 'select',
              prop: 'deductType',
              label: '扣料方式',
              enum: 'DEDUCT_TYPE'
            },
            {
              itemType: 'select',
              prop: 'isShutdown',
              label: '是否停机清料',
              enum: 'YN'
            },
            {
              itemType: 'input',
              prop: 'dotNumber',
              label: '点位数'
            },
            {
              itemType: 'input',
              prop: 'batchNum',
              label: '批次数',
              hasSlot: true
            },
            {
              itemType: 'input',
              prop: 'batch1Name',
              label: '批次1名称'
            },
            {
              itemType: 'input',
              prop: 'batch2Name',
              label: '批次2名称'
            },
            {
              itemType: 'input',
              prop: 'batch3Name',
              label: '批次3名称'
            }
          ]
        } else {
          return [
            {
              itemType: 'select',
              prop: 'code',
              label: '物料编号',
              hasSlot: true
            },
            {
              itemType: 'select',
              prop: 'deductType',
              label: '扣料方式',
              enum: 'DEDUCT_TYPE'
            },
            {
              itemType: 'select',
              prop: 'isShutdown',
              label: '是否停机清料',
              enum: 'YN'
            },
            {
              itemType: 'input',
              prop: 'dotNumber',
              label: '点位数'
            },
            {
              itemType: 'input',
              prop: 'batchNum',
              label: '批次数',
              hasSlot: true
            }
          ]
        }
      }
    },
    mounted() {
      this.initMaterialList()
    },
    methods: {
      operationChange(operation) {
        this.operation = operation
        if (operation == 'add') {
          this.addFormData.batchNum = ''
          this.batchNum = ''
        }
        console.log('operation:', operation)
      },
      batchNumChange(e) {
        this.batchNum = e
        if (e == 1) {
          this.addFormData.batch2Name = ''
          this.addFormData.batch3Name = ''
        }
        if (e == 2) {
          this.addFormData.batch3Name = ''
        }
        console.log(e)
      },
      getDayDisabled(e) {
        this.batchNum = e
        if (e == 1) {
          this.addFormData.batch2Name = ''
          this.addFormData.batch3Name = ''
        }
        if (e == 2) {
          this.addFormData.batch3Name = ''
        }
      },
      delRow(data) {
        let param = {
          materialBatchId: data.id
        }
        return del(param)
      },
      editFunction(e) {
        console.log(e)
        let data = e
        if (data.batchNum == 1) {
          data.batch2Name = ''
          data.batch3Name = ''
        }
        if (data.batchNum == 2) {
          data.batch3Name = ''
        }
        return edit(data)
      },
      initMaterialList() {
        queryAll().then((res) => {
          this.materialList = res.data
        })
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
