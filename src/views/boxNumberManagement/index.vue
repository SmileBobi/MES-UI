<!--  箱号管理 -->
<template>
  <div>
    <curd-page
      ref="curdPage"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :update-form-config="updateFormConfig"
      :update-form-rules="updateFormRules"
      :update-function="editFunction"
      :add-form-config="addFormConfig"
      :add-form-data="addFormData"
      :add-form-rules="addFormRules"
      :add-function="addFunction"
      :details-form-config="detailsFormConfig"
      :header-action="false"
      :edit-form-slots="updateFormSlots"
      operation-width="340"
    >
      <template #more-operations="scope">
        <el-button
          @click="handleUnbindingClick(scope.row)"
          :disabled="scope.row.unbindStatus == 1"
        >
          解除绑定
        </el-button>
        <el-button
          @click="lockFun(scope.row)"
          :disabled="scope.row.isLock == 0"
        >
          解除锁定
        </el-button>
      </template>
      <template v-slot:status="scope">
        <el-select
          ref="statusRef"
          v-model="scope.form.status"
          @change="statusChange"
          style="width: 280px"
        >
          <el-option
            v-for="item in BOX_NUMBER_STATUS"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
        <el-input
          style="width: 0px"
          hidden
          :disabled="getDayDisabled(scope.form.status)"
        ></el-input>
      </template>
    </curd-page>
    <el-dialog
      title="解除绑定"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :visible.sync="unbindingDialogVisible"
      @close="dialogClose()"
      width="35%"
    >
      <el-form
        :model="unbindingData"
        :rules="unbindingRules"
        size="medium"
        label-width="120px"
      >
        <el-form-item label="解绑起始工序" prop="workProcessCode">
          <el-select
            v-model="unbindingData.workProcessCode"
            lpaceholder="请选择"
            :style="{ width: '100%' }"
          >
            <el-option
              v-for="item in productionOption"
              :key="item.workProcessCode"
              :label="item.workProcessName"
              :value="item.workProcessCode"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" size="small" @click="unbindSubmit">
          确定
        </el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import {
    pageQuery,
    edit,
    generatorPackageRecords,
    getWorkProcedure,
    unbind,
    unLock
  } from '@/api/boxNumberManagement'
  import { queryAll } from '@/api/material/material'

  export default {
    name: 'BoxNumberManagement',
    data() {
      return {
        id: '',
        BOX_NUMBER_STATUS: [
          { label: '标准', value: 1 },
          { label: '尾箱', value: 2 }
        ],
        dayDisabled: false,
        pageQueryFunction: pageQuery,
        editFunction: edit,
        addFunction: generatorPackageRecords,
        queryFormData: {
          boxNumber: '',
          status: '',
          isLock: '',
          updateTimeInterval: []
        },
        updateFormSlots: [{ slotName: 'status', curdSlotName: 'status' }],
        queryFormConfig: [
          { itemType: 'input', prop: 'boxNumber', placeholder: '箱号编码' },
          {
            itemType: 'select',
            prop: 'status',
            placeholder: '状态',
            enum: 'BOX_NUMBER_STATUS'
          },
          {
            itemType: 'select',
            prop: 'isLock',
            placeholder: '锁定状态',
            enum: 'REPORT_LOCK'
          },
          {
            itemType: 'datePicker',
            prop: 'updateTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '最后修改开始',
            endPlaceholder: '结束时间'
          }
        ],
        tableColumns: [
          { label: '序号', type: 'index', width: '50' },
          { label: '箱号编码', prop: 'boxNumber', width: '200' },
          { label: '状态', prop: 'status', enumType: 'BOX_NUMBER_STATUS' },
          { label: '允许天数', prop: 'daysAllowed' },
          {
            label: '解绑状态',
            prop: 'unbindStatus',
            enumType: 'BOX_UNBIND_STATUS'
          },
          {
            label: '解绑起始工序',
            prop: 'workProcedureName'
          },
          {
            label: '锁定状态',
            prop: 'isLock',
            enumType: 'REPORT_LOCK'
          },
          // { label: '修改人', prop: 'updateUser' },
          { label: '最后修改时间', prop: 'updateTime' }
        ],
        updateFormRules: {
          boxNumber: [
            { required: true, message: '箱号编码必填', trigger: 'blur' }
          ],
          status: [
            { required: true, message: '状态必填', trigger: ['blur', 'change'] }
          ],
          daysAllowed: [
            { required: true, message: '客户料号必填', trigger: 'blur' }
          ]
        },
        addFormData: {
          materialCode: '',
          packageCapacity: '',
          packageDate: ''
        },
        addFormRules: {
          materialCode: [
            { required: true, message: '料号不能为空', trigger: 'blur' }
          ],
          packageCapacity: [
            { required: true, message: '满箱数不能为空', trigger: 'blur' }
          ],
          packageDate: [
            { required: true, message: '包装日期不能为空', trigger: 'blur' }
          ]
        },
        unbindingRules: {
          workProcessCode: [
            {
              required: true,
              message: '请选择用户',
              trigger: 'blur'
            }
          ]
        },
        materialList: [],
        unbindingDialogVisible: false,
        unbindingData: {},
        productionOption: []
      }
    },
    computed: {
      addFormConfig() {
        return [
          {
            itemType: 'select',
            prop: 'materialCode',
            label: '料号',
            options: this.materialList,
            filterable: true
          },
          {
            itemType: 'input',
            prop: 'packageCapacity',
            type: 'int',
            label: '满箱数'
          },
          {
            itemType: 'datePicker',
            prop: 'packageDate',
            type: 'date',
            label: '包装日期',
            placeholder: '包装日期',
            valueFormat: 'yyyy-MM-dd'
          }
        ]
      },
      updateFormConfig() {
        if (this.dayDisabled) {
          return [
            {
              itemType: 'input',
              prop: 'boxNumber',
              label: '箱号编码',
              disabled: true
            },
            {
              itemType: 'input',
              prop: 'status',
              label: '状态',
              enum: 'BOX_NUMBER_STATUS',
              hasSlot: true
            },
            {
              itemType: 'input',
              prop: 'createUser',
              label: '创建人',
              disabled: true
            },
            {
              itemType: 'input',
              prop: 'createTime',
              label: '创建时间',
              disabled: true
            },
            {
              itemType: 'input',
              prop: 'updateUser',
              label: '修改人',
              disabled: true
            },
            {
              itemType: 'input',
              prop: 'updateTime',
              label: '修改时间',
              disabled: true
            }
          ]
        } else {
          return [
            {
              itemType: 'input',
              prop: 'boxNumber',
              label: '箱号编码',
              disabled: true
            },
            {
              itemType: 'input',
              prop: 'status',
              label: '状态',
              enum: 'BOX_NUMBER_STATUS',
              hasSlot: true
            },
            {
              itemType: 'input',
              prop: 'daysAllowed',
              label: '允许天数',
              disabled: this.dayDisabled,
              type: 'int'
            },
            {
              itemType: 'input',
              prop: 'createUser',
              label: '创建人',
              disabled: true
            },
            {
              itemType: 'input',
              prop: 'createTime',
              label: '创建时间',
              disabled: true
            },
            {
              itemType: 'input',
              prop: 'updateUser',
              label: '修改人',
              disabled: true
            },
            {
              itemType: 'input',
              prop: 'updateTime',
              label: '修改时间',
              disabled: true
            }
          ]
        }
      },
      detailsFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'boxNumber',
            label: '箱号编码',
            disabled: true
          },
          {
            itemType: 'select',
            prop: 'status',
            label: '状态',
            enum: 'BOX_NUMBER_STATUS',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'daysAllowed',
            label: '允许天数',
            disabled: true,
            type: 'int'
          },
          {
            itemType: 'input',
            prop: 'createUser',
            label: '创建人',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'createTime',
            label: '创建时间',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'updateUser',
            label: '修改人',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'updateTime',
            label: '修改时间',
            disabled: true
          }
        ]
      }
    },
    mounted() {
      this.initMaterialList()
    },
    methods: {
      lockFun(row) {
        this.$confirm('此操作将解除锁定该数据, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            let data = {
              boxNumber: row.boxNumber
            }
            unLock(data)
              .then((res) => {
                if (res && res.success) {
                  this.$refs['curdPage'].query(this.queryFormData)
                  this.$message({
                    type: 'success',
                    message: '操作成功!'
                  })
                }
              })
              .catch((err) => {
                this.$message.error(err.message)
              })
          })
          .catch(() => {
            this.$message({
              type: 'info',
              message: '已取消操作'
            })
          })
      },
      getDayDisabled(value) {
        if (value == 2) {
          this.dayDisabled = false
        } else {
          this.dayDisabled = true
        }
        return this.dayDisabled
      },
      statusChange(value) {
        if (value == 2) {
          this.dayDisabled = false
        } else {
          this.dayDisabled = true
        }
      },
      delRow(data) {
        this.$confirm('此操作将永久删除该信息, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            let param = {
              serialNumber: data.serialNumber
            }
            return del(param)
          })
          .catch(() => {
            this.$message({
              type: 'info',
              message: '已取消删除'
            })
          })
      },
      initMaterialList() {
        queryAll().then((res) => {
          this.materialList = res.data.map((item) => {
            return {
              label: item.code,
              value: item.code
            }
          })
        })
      },
      handleUnbindingClick(row) {
        this.id = row.id
        this.unbindingDialogVisible = true
        let data = {
          boxNumber: row.boxNumber
        }
        getWorkProcedure(data).then((res) => {
          console.log(res)
          this.productionOption = res.data
        })
      },
      unbindSubmit() {
        let data = {
          id: this.id,
          workProcedureCode: this.unbindingData.workProcessCode
        }
        console.log(data)
        unbind(data).then((res) => {
          this.unbindingDialogVisible = false
          this.$refs['curdPage'].query(this.queryFormData)
          this.unbindingData = {}
        })
      },
      dialogClose() {
        this.unbindingDialogVisible = false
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
