<!--  物料基础管理 -->
<template>
  <div>
    <curd-page
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :headerAction="false"
      ref="curdPage"
      checkbox
      @onSelect="handleSelectionChange"
      :tableTitle="tableTitle"
      :details-form-config="detailsFormConfig"
      :details-form-column="2"
      dialog-width="900px"
      :update-form-config="updateFormConfig"
      :update-form-rules="updateFormRules"
      :update-function="editFunction"
      :update-btn-is-clickable="isClickable"
      :update-form-column="2"
      operation-width="160px"
      curdFormLabelWidth="120px"
    >
      <!--      <template #more-operations="scope">-->
      <!--        <el-button @click.native.stop="delRow(scope.row)" :disabled="scope.row.status == 1 ? true : false">删除-->
      <!--        </el-button>-->
      <!--      </template>-->
      <template #more-actions>
        <el-row>
          <el-col :span="2" class="el_col_import">
            <custom-upload
              identifier="materialOrder"
              template-file-name="物料模板文件"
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
  import { pageQuery, handle, edit } from '@/api/material/material'

  export default {
    name: 'Material',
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
        tableTitle: '物料列表',
        pageQueryFunction: pageQuery,
        editFunction: edit,
        queryFormData: {
          code: '',
          name: '',
          billState: '',
          isLock: ''
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'code', placeholder: '物料编码' },
          { itemType: 'input', prop: 'name', placeholder: '物料名称' },
          {
            itemType: 'select',
            prop: 'billState',
            placeholder: '单据状态',
            enum: 'DOCUMENT_STATUS'
          },
          {
            itemType: 'select',
            prop: 'isLock',
            placeholder: '锁定状态',
            enum: 'REPORT_LOCK'
          }
        ],
        tableColumns: [
          { label: '物料编码', prop: 'code' },
          { label: '单据状态', prop: 'billState', enumType: 'DOCUMENT_STATUS' },
          {
            label: '锁定状态',
            prop: 'isLock',
            enumType: 'REPORT_LOCK'
          },
          { label: '物料名称', prop: 'name' },
          { label: '规格', prop: 'norms' },
          { label: '原料标记', prop: 'sign' },
          { label: '原料Cu数', prop: 'cuNum' },
          { label: '物料类型', prop: 'type' },
          { label: '物料组', prop: 'materialGroup' },
          { label: '物料来源', prop: 'source' },
          { label: '基本单位', prop: 'company' },
          { label: '默认仓库', prop: 'warehouse' },
          { label: 'ABC分类', prop: 'classify' },
          { label: '是否专案', prop: 'isProject' },
          { label: '采用证书限制', prop: 'isLimit', enumType: 'IS_LIMIT' },
          { label: '创建人', prop: 'createUser' },
          { label: '创建时间', prop: 'createTime' }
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
        detailsFormConfig: [
          {
            itemType: 'input',
            label: '物料编码',
            prop: 'code',
            disabled: true
          },
          {
            itemType: 'select',
            label: '单据状态',
            prop: 'billState',
            enum: 'DOCUMENT_STATUS',
            disabled: true
          },
          {
            itemType: 'input',
            label: '物料名称',
            prop: 'name',
            disabled: true
          },
          { itemType: 'input', label: '规格', prop: 'norms', disabled: true },
          {
            itemType: 'input',
            label: '原料标记',
            prop: 'sign',
            disabled: true
          },
          {
            itemType: 'input',
            label: '原料Cu数',
            prop: 'cuNum',
            disabled: true
          },
          {
            itemType: 'input',
            label: '物料类型',
            prop: 'type',
            disabled: true
          },
          {
            itemType: 'input',
            label: '物料组',
            prop: 'materialGroup',
            disabled: true
          },
          {
            itemType: 'input',
            label: '物料来源',
            prop: 'source',
            disabled: true
          },
          {
            itemType: 'input',
            label: '基本单位',
            prop: 'company',
            disabled: true
          },
          {
            itemType: 'input',
            label: '默认仓库',
            prop: 'warehouse',
            disabled: true
          },
          {
            itemType: 'input',
            label: 'ABC分类',
            prop: 'classify',
            disabled: true
          },
          {
            itemType: 'input',
            label: '是否专案',
            prop: 'isProject',
            disabled: true
          },
          {
            itemType: 'input',
            label: '创建人',
            prop: 'createUser',
            disabled: true
          },
          {
            itemType: 'input',
            label: '创建时间',
            prop: 'createTime',
            disabled: true
          }
        ],

        updateFormRules: {
          isLock: [
            { required: true, message: '是否锁定不能为空', trigger: 'blur' }
          ],
          cuNum: [
            {
              required: true,
              message: '原料Cu数不能为空',
              trigger: 'blur'
            },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value < 1 || value > 7) {
                  callback(new Error('原料Cu数为1到7之间整数，不可输入非数字'))
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ]
        },
        selectedMaterial: [] //选中的数据
      }
    },
    computed: {
      updateFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'code',
            label: '物料编码',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'name',
            label: '物料名称',
            disabled: true
          },
          {
            itemType: 'select',
            label: '是否锁定',
            placeholder: '请选择',
            prop: 'isLock',
            enum: 'REPORT_LOCK'
          },
          {
            itemType: 'select',
            label: '采用证书限制',
            placeholder: '请选择',
            prop: 'isLimit',
            enum: 'IS_LIMIT'
          },
          {
            itemType: 'input',
            prop: 'norms',
            label: '规格',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'company',
            label: '单位',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'isProject',
            label: '是否专案',
            disabled: true
          },
          {
            itemType: 'input',
            label: '原料Cu数',
            prop: 'cuNum'
          }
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
        this.selectedMaterial = []
        this.selectedMaterial = val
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
      }
    }
  }
</script>

<style scoped>
  .el_col_import {
    margin-left: -68px;
  }
</style>
