<!--  工厂管理 -->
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
      :add-form-config="addFormConfig"
      :add-form-data="addFormData"
      :add-form-rules="addFormRules"
      :add-function="addFunction"
      :update-form-config="updateFormConfig"
      :update-form-rules="updateFormRules"
      :update-function="editFunction"
      :details-form-config="detailsFormConfig"
      :update-btn-is-clickable="isClickable"
    >
      <!--      <template #more-operations="scope">-->
      <!--        <el-button @click.native.stop="delRow(scope.row)" :disabled="scope.row.status == 1 ? true : false">删除-->
      <!--        </el-button>-->
      <!--      </template>-->
      <template #more-actions>
        <el-button @click="operation('check')">审核</el-button>
        <el-button @click="operation('noCheck')">反审核</el-button>
        <el-button @click="operation('del')">删除</el-button>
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
  import { pageQuery, handle, add, edit } from '@/api/factory/factory'

  export default {
    name: 'Factory',
    data() {
      return {
        updateBtnName: '详情',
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
        tableTitle: '工厂列表',
        pageQueryFunction: pageQuery,
        addFunction: add,
        editFunction: edit,
        queryFormData: {
          code: '',
          name: '',
          status: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'code', placeholder: '单据编号' },
          { itemType: 'input', prop: 'name', placeholder: '工厂名称' },
          {
            itemType: 'select',
            prop: 'status',
            placeholder: '单据状态',
            enum: 'DOCUMENT_STATUS'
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
          { label: '工厂名称', prop: 'name' },
          { label: '备注', prop: 'remarks' },
          { label: '创建时间', prop: 'createTime' }
        ],
        addFormData: {
          name: '',
          remarks: ''
        },
        addFormConfig: [
          { itemType: 'input', prop: 'name', label: '工厂名称' },
          { itemType: 'input', prop: 'remarks', label: '备注' }
        ],
        addFormRules: {
          name: [
            { required: true, message: '工厂名称不能为空', trigger: 'blur' },
            { max: 12, message: '工厂名称不能超过十二位', trigger: 'blur' }
          ],
          remarks: [{ max: 64, message: '备注不能超过64位', trigger: 'blur' }]
        },
        updateFormConfig: [
          {
            itemType: 'input',
            prop: 'code',
            label: '单据编号',
            disabled: true
          },
          { itemType: 'input', prop: 'name', label: '工厂名称' },
          {
            itemType: 'select',
            prop: 'status',
            label: '单据状态',
            enum: 'DOCUMENT_STATUS',
            disabled: true
          },
          { itemType: 'input', prop: 'remarks', label: '备注' },
          {
            itemType: 'input',
            prop: 'createTime',
            label: '创建时间',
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
            prop: 'updateTime',
            label: '修改时间',
            disabled: true
          }
        ],
        detailsFormConfig: [
          {
            itemType: 'input',
            prop: 'code',
            label: '单据编号',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'name',
            label: '工厂名称',
            disabled: true
          },
          {
            itemType: 'select',
            prop: 'status',
            label: '单据状态',
            enum: 'DOCUMENT_STATUS',
            disabled: true
          },
          { itemType: 'input', prop: 'remarks', label: '备注', disabled: true },
          {
            itemType: 'input',
            prop: 'createTime',
            label: '创建时间',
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
            prop: 'updateTime',
            label: '修改时间',
            disabled: true
          }
        ],
        updateFormRules: {
          name: [
            { required: true, message: '工厂名称不能为空', trigger: 'blur' },
            { max: 12, message: '工厂名称不能超过十二位', trigger: 'blur' }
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
        ]
      }
    },
    methods: {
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
      deleteRow(row) {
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

<style scoped></style>
