<!-- 工序管理 -->
<template>
  <div>
    <curd-page
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :headerAction="false"
      checkbox
      ref="curdPage"
      @onSelect="handleSelectionChange"
      :tableTitle="tableTitle"
      :update-form-config="updateFormConfig"
      :update-form-rules="updateFormRules"
      :update-function="editFunction"
      :details-form-config="detailsFormConfig"
      :update-form-column="2"
      :details-form-column="2"
      dialog-width="1000px"
      curdFormLabelWidth="120px"
      :update-btn-is-clickable="isClickable"
      @operationChange="operationChange"
    >
      <template #more-actions>
        <el-row>
          <el-col :span="2" class="el_col_import">
            <custom-upload
              identifier="workProcedure"
              template-file-name="工序模板文件"
            >
              <el-button>导入</el-button>
            </custom-upload>
          </el-col>
          <el-button @click="operation('check')">审核</el-button>
          <el-button @click="operation('noCheck')">反审核</el-button>
          <el-button @click="operation('del')">删除</el-button>
        </el-row>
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
  import {
    pageQuery,
    handle,
    add,
    edit
  } from '@/api/workProcedure/workProcedure'

  export default {
    name: 'WorkProcedure',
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
        tableTitle: '工序列表',
        pageQueryFunction: pageQuery,
        addFunction: add,
        editFunction: edit,
        queryFormData: {
          code: '',
          name: '',
          status: '',
          warningProcedure: '',
          createTimeInterval: [],
          createUser: ''
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'code', placeholder: '单据编号' },
          { itemType: 'input', prop: 'name', placeholder: '工序名称' },
          {
            itemType: 'select',
            prop: 'status',
            placeholder: '单据状态',
            enum: 'DOCUMENT_STATUS'
          },
          {
            itemType: 'select',
            prop: 'warningProcedure',
            placeholder: '预警工序',
            enum: 'IS_WARNING'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            span: 2
          }
        ],
        tableColumns: [
          { label: '单据编号', prop: 'code' },
          { label: '单据状态', prop: 'status', enumType: 'DOCUMENT_STATUS' },
          { label: '工序名称', prop: 'name' },
          {
            label: '预警工序',
            prop: 'warningProcedure',
            enumType: 'IS_WARNING'
          },
          { label: '良率下限（%）', prop: 'lowLimit' },
          {
            label: '复判是否计算',
            prop: 'calculateReJudgment',
            enumType: 'IS_WARNING'
          },
          { label: '创建时间', prop: 'createTime' },
          { label: '创建人', prop: 'createUser' }
        ],
        updateFormRules: {
          name: [
            { required: true, message: '工序名称不能为空', trigger: 'blur' },
            { max: 12, message: '工厂名称不能超过十二位', trigger: 'blur' }
          ],
          lowLimit: [
            { required: true, message: '良率下限不能为空', trigger: 'blur' },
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
          calculateReJudgment: [
            { required: true, message: '请选择复判是否计算', trigger: 'blur' }
          ]
        },
        selectedMaterial: [], //选中的数据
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
        upDataForm: {},
        detailsForm: {}
      }
    },
    computed: {
      updateFormConfig() {
        if (this.upDataForm.warningProcedure == 1) {
          return [
            {
              itemType: 'input',
              prop: 'code',
              label: '单据编号',
              disabled: true
            },
            { itemType: 'input', prop: 'name', label: '工序名称' },
            {
              itemType: 'select',
              prop: 'status',
              label: '单据状态',
              enum: 'DOCUMENT_STATUS',
              disabled: true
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
              prop: 'checkUser',
              label: '审核人',
              disabled: true
            },
            {
              itemType: 'input',
              prop: 'checkTime',
              label: '审核时间',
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
            },
            {
              itemType: 'select',
              prop: 'warningProcedure',
              label: '预警工序',
              enum: 'IS_WARNING'
            },
            { itemType: 'input', prop: 'lowLimit', label: '良率下限（%）' },
            {
              itemType: 'select',
              prop: 'calculateReJudgment',
              label: '复判是否计算',
              enum: 'IS_WARNING'
            }
          ]
        } else {
          return [
            {
              itemType: 'input',
              prop: 'code',
              label: '单据编号',
              disabled: true
            },
            { itemType: 'input', prop: 'name', label: '工序名称' },
            {
              itemType: 'select',
              prop: 'status',
              label: '单据状态',
              enum: 'DOCUMENT_STATUS',
              disabled: true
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
              prop: 'checkUser',
              label: '审核人',
              disabled: true
            },
            {
              itemType: 'input',
              prop: 'checkTime',
              label: '审核时间',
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
            },
            {
              itemType: 'select',
              prop: 'warningProcedure',
              label: '预警工序',
              enum: 'IS_WARNING'
            }
          ]
        }
      },
      detailsFormConfig() {
        if (this.detailsForm.warningProcedure == 1) {
          return [
            {
              itemType: 'input',
              prop: 'code',
              label: '单据编号',
              disabled: true
            },
            { itemType: 'input', prop: 'name', label: '工序名称' },
            {
              itemType: 'select',
              prop: 'status',
              label: '单据状态',
              enum: 'DOCUMENT_STATUS',
              disabled: true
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
              prop: 'checkUser',
              label: '审核人',
              disabled: true
            },
            {
              itemType: 'input',
              prop: 'checkTime',
              label: '审核时间',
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
            },
            {
              itemType: 'select',
              prop: 'warningProcedure',
              label: '预警工序',
              enum: 'IS_WARNING'
            },
            { itemType: 'input', prop: 'lowLimit', label: '良率下限（%）' },
            {
              itemType: 'select',
              prop: 'calculateReJudgment',
              label: '复判是否计算',
              enum: 'IS_WARNING'
            }
          ]
        } else {
          return [
            {
              itemType: 'input',
              prop: 'code',
              label: '单据编号',
              disabled: true
            },
            { itemType: 'input', prop: 'name', label: '工序名称' },
            {
              itemType: 'select',
              prop: 'status',
              label: '单据状态',
              enum: 'DOCUMENT_STATUS',
              disabled: true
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
              prop: 'checkUser',
              label: '审核人',
              disabled: true
            },
            {
              itemType: 'input',
              prop: 'checkTime',
              label: '审核时间',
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
            },
            {
              itemType: 'select',
              prop: 'warningProcedure',
              label: '预警工序',
              enum: 'IS_WARNING',
              disabled: true
            }
          ]
        }
      }
    },
    methods: {
      operationChange(row) {
        if (row == 'details') {
          this.$nextTick(() => {
            //DOM现在更新了
            this.detailsForm = this.$refs.curdPage.detailsFormData
          })
        } else {
          this.$nextTick(() => {
            //DOM现在更新了
            this.upDataForm = this.$refs.curdPage.updateFormData
          })
        }
      },
      isClickable(val) {
        if (val.status == 2) {
          return false
        }
        return true
      },
      closeCustomResult(val) {
        if (!val) {
          this.resultVisible = false
        }
      },
      delRow(data) {
        this.selectedMaterial = []
        this.selectedMaterial.push(data)
        this.operation('del')
      },
      handleSelectionChange(val) {
        console.log(val)
        this.selectedMaterial = val
      },
      async operation(type) {
        if (this.selectedMaterial.length <= 0) {
          this.$message.warning('请选择数据！')
          return
        }
        this.handleInfo.ids = []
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

        console.log('selectedMaterial', this.selectedMaterial)
        await this.selectedMaterial.forEach((item, index) => {
          this.handleInfo.ids.push(item.id)
        })

        console.log('handleInfo', this.handleInfo)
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
      deleteRow(row) {
        alert(1)
        this.$confirm('确定要删除吗？')
          .then((_) => {
            this.delFunction(row).then((res) => {
              if (res.success) {
                this.$baseMessage('删除成功', 'success')
                this.query(this.queryFormData)
              }
            })
          })
          .catch((_) => {})
      }
    }
  }
</script>

<style scoped>
  .el_col_import {
    margin-left: -68px;
  }
</style>
