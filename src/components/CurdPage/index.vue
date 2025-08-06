<template>
  <div>
    <div class="curd-page-container common-container">
      <div class="query-form-class">
        <div v-if="queryFormTitle" class="query-form-title">
          {{ queryFormTitle }}
        </div>
        <custom-form
          ref="queryForm"
          :form-config="queryFormConfig"
          :model="queryFormData"
          :label-width="queryFormLabelWidth"
          :rules="queryFormRules"
          submit-text="查询"
          @reset="reset"
          @submit="query1"
        ></custom-form>
      </div>

      <div class="curd-page-splitter"></div>

      <slot name="table-pre"></slot>

      <div class="curd-table-class">
        <custom-table
          :columns="tableColumns"
          :data="tableData"
          :total="total"
          :page-index="pageIndex"
          :page-size="pageSize"
          :checkbox="checkbox"
          :serial-number="serialNumber"
          :selectable="selectable"
          :show-operation="showOperation"
          :summary="summary"
          :operation-width="operationWidth"
          @onSelect="selectFunction"
          @page-change="handlePageChange"
          toolbar
          @size-change="handlePageSizeChange"
        >
          <template
            v-for="(_, name) in $scopedSlots"
            :slot="name"
            slot-scope="row"
          >
            <slot :name="name" v-bind="row" />
          </template>
          <template #title>
            <span class="table-title">{{ tableTitle }}</span>
          </template>
          <template #default="scope">
            <el-button
              v-if="detailsFormConfig"
              @click.native.stop="showDetailsDialog(scope.row)"
            >
              {{ detailsBtnMsg }}
            </el-button>
            <el-button
              v-if="updateFormConfig && updateFunction"
              :disabled="updateBtnIsClickable(scope.row)"
              @click.native.stop="showUpdateDialog(scope.row)"
            >
              {{ updateBtnMsg }}
            </el-button>
            <el-button
              v-if="delFunction"
              @click.native.stop="deleteRow(scope.row)"
            >
              {{ delBtnMsg }}
            </el-button>
            <el-button
              v-for="(operationButton, index) of getOperationButtons(scope.row)"
              :key="'operationBtn' + index"
              :type="operationButton.type"
              @click.native.stop="operationBtnClick(operationButton, scope.row)"
            >
              {{ operationButton.message }}
            </el-button>
            <slot name="more-operations" v-bind="scope" />
          </template>
          <template #actions>
            <el-button
              v-if="addFormConfig && addFormData && addFunction"
              @click="showAddDialog"
            >
              {{ addBtnMsg }}
            </el-button>
            <el-button
              v-if="exportIdentifier && exportFileName"
              @click="exportData"
            >
              导出
            </el-button>
            <slot name="more-actions" />
          </template>
        </custom-table>
      </div>

      <el-dialog
        :title="
          operation === 'add'
            ? addDialogTitle
            : operation === 'details'
            ? detailsDialogTitle
            : updateDialogTitle
        "
        :visible.sync="dialogVisible"
        v-if="dialogVisible"
        :before-close="beforeClose"
        :close-on-click-modal="false"
        :close-on-press-escape="false"
        :width="dialogWidth"
      >
        <custom-form
          :form-config="
            operation === 'add'
              ? addFormConfig
              : operation === 'details'
              ? detailsFormConfig
              : updateFormConfig
          "
          :model="
            operation === 'add'
              ? addFormData
              : operation === 'details'
              ? detailsFormData
              : updateFormData
          "
          :rules="
            operation === 'add'
              ? addFormRules
              : operation === 'details'
              ? detailsFormRules
              : updateFormRules
          "
          :column="dialogFormColumn"
          :label-width="curdFormLabelWidth"
          :submit-text="submitText"
          :reset-text="resetText"
          :disabled="detailsFormDisabled"
          ref="dialogForm"
          @submit="submit"
          @reset="reset"
        >
          <template
            v-if="
              operation === 'add' && addFormSlots && addFormSlots.length > 0
            "
          >
            <template
              v-for="slotItem in addFormSlots"
              :slot="slotItem.slotName"
            >
              <slot :name="slotItem.curdSlotName" v-bind:form="addFormData" />
            </template>
          </template>
          <template
            v-if="
              operation === 'update' &&
              editFormSlots &&
              editFormSlots.length > 0
            "
          >
            <template
              v-for="slotItem in editFormSlots"
              :slot="slotItem.slotName"
            >
              <slot
                :name="slotItem.curdSlotName"
                v-bind:form="updateFormData"
              />
            </template>
          </template>
          <template
            v-if="
              operation === 'details' &&
              detailsFormSlots &&
              detailsFormSlots.length > 0
            "
          >
            <template
              v-for="slotItem in detailsFormSlots"
              :slot="slotItem.slotName"
            >
              <slot
                :name="slotItem.curdSlotName"
                v-bind:form="detailsFormData"
              />
            </template>
          </template>
          <template #actions>
            <el-button v-if="!detailsFormDisabled" @click="cancel()">
              取消
            </el-button>
          </template>
        </custom-form>
      </el-dialog>
    </div>
  </div>
</template>

<script>
  import { createExportTask, createZipExportTask } from '@/api/fm'

  export default {
    name: 'CurdPage',
    props: {
      /******* 查询表单 ********/
      initTableData: { type: Boolean },
      queryFormLabelWidth: { type: String, default: '0' },
      queryFormData: { type: Object, required: true },
      queryFormConfig: { type: Array, required: true },
      queryFunction: { type: Function, required: true },
      queryFormReset: { type: [Boolean, String] },
      operationWidth: { type: String },
      queryFormRules: Object,
      /******* 结果列表 ********/
      tableColumns: { type: Array, required: true },
      checkbox: { type: Boolean, default: false },
      serialNumber: { type: Boolean, default: false },
      /******* 添加/编辑弹窗 *********/
      addBtnMsg: { type: String, default: '新增' },
      addFormData: Object,
      addFormConfig: Array,
      addFormRules: Object,
      addFunction: Function,
      addBeforeFunction: Function,
      addDialogTitle: { type: String, default: '新增' },
      addDialogBeforeClose: Function,
      addFormColumn: { type: Number, default: 1 },
      // 新增 / 修改 /详情表单 label 宽度
      curdFormLabelWidth: { type: String, default: '80px' },
      dialogWidth: { type: String, default: '450px' },
      updateDialogTitle: { type: String, default: '编辑' },
      updateFormConfig: Array,
      updateFormRules: Object,
      updateFunction: Function,
      selectable: Function,
      updateBtnMsg: { type: String, default: '修改' },
      updateFormColumn: { type: Number, default: 1 },
      //修改按钮置灰
      updateBtnIsClickable: {
        type: Function,
        default: function (val) {
          return false
        }
      },
      detailsDialogTitle: { type: String, default: '详情' },
      detailsFormConfig: Array,
      detailsFormRules: Object,
      detailsBtnMsg: { type: String, default: '详情' },
      detailsFormColumn: { type: Number, default: 1 },
      delFunction: Function,
      delBtnMsg: { type: String, default: '删除' },
      showOperation: { type: Boolean, default: true },
      summary: Boolean,
      /**
       * 每一行数据后面的操作按钮集合
       * 对象属性：
       *  message : 按钮展示信息
       *  type : 按钮类型
       *  clickFunction : 点击函数
       *  isShow : 是否展示函数
       *  needRefresh : 点击后，是否需要刷新页面
       */
      operationButtons: Array,
      queryFormTitle: String,
      tableTitle: {
        type: String,
        default: '数据列表'
      },
      /****** 导出模块 *******/
      exportIdentifier: String,
      exportFileName: String,
      exportFileType: String,
      /****** slot *******/
      queryFormSlots: Array,
      addFormSlots: Array,
      editFormSlots: Array,
      detailsFormSlots: Array
    },
    data() {
      return {
        pageIndex: 1,
        pageSize: 10,
        tableData: [],
        total: 0,
        dialogVisible: false,
        operation: '',
        updateFormData: {},
        detailsFormData: {},
        submitText: '提交',
        resetText: '重置',
        detailsFormDisabled: false,
        queryParamChanged: false
      }
    },
    computed: {
      dialogFormColumn() {
        if (this.operation === 'add') {
          this.submitText = '提交'
          this.resetText = '重置'
          return this.addFormColumn
        } else if (this.operation === 'update') {
          this.submitText = '提交'
          this.resetText = '重置'
          return this.updateFormColumn
        } else if (this.operation === 'details') {
          this.submitText = false
          this.resetText = false
          return this.detailsFormColumn
        } else {
          return 1
        }
      }
    },
    watch: {
      queryFormData: {
        handler: function (newVal, oldVal) {
          // console.log(!_.isEqual(newVal, oldVal))
          // this.queryParamChanged = true
          if (!_.isEqual(newVal, oldVal)) {
            this.queryParamChanged = true
          }
        },
        deep: true
      }
    },
    mounted() {
      if (!this.initTableData) {
        this.query(this.queryFormData)
      }
    },
    methods: {
      query1() {
        if (this.initTableData) {
          if (!this.queryFormData.orderId) {
            return this.$message.error('请输入订单编号')
          }
        }
        this.queryParamChanged = true
        this.query(this.queryFormData)
      },
      selectFunction(val) {
        if (!this.checkbox) {
          return false
        }
        this.$emit('onSelect', val)
      },
      reset() {
        this.$emit('reset')
      },
      query(formData) {
        let params = {}
        Object.assign(params, formData)
        if (this.queryParamChanged) {
          params.pageIndex = 1
          params.pageSize = 10
          console.log('123')
        } else {
          params.pageIndex = this.pageIndex
          params.pageSize = this.pageSize
          console.log('234')
        }
        this.queryFunction(params).then((res) => {
          this.queryParamChanged = false
          this.tableData = res.data.data
          console.log(this.tableData)
          this.total = res.data.total
          this.pageIndex = res.data.pageIndex
          this.pageSize = res.data.pageSize
          this.$emit('query-success', params, res)
        })
      },
      handlePageChange(pageIndex) {
        this.pageIndex = pageIndex
        this.query(this.queryFormData)
      },
      handlePageSizeChange(pageSize) {
        this.pageSize = pageSize
        this.query(this.queryFormData)
      },
      showAddDialog() {
        this.operation = 'add'
        this.detailsFormDisabled = false
        this.$emit('operationChange', this.operation)
        if (this.addBeforeFunction) {
          this.addBeforeFunction()
        }
        this.dialogVisible = true
        this.getDialogVisible()
      },
      showUpdateDialog(row) {
        this.operation = 'update'
        this.detailsFormDisabled = false
        this.$emit('operationChange', this.operation, row)
        // Object.assign(this.updateFormData, row)
        this.updateFormData = { ...row }
        this.dialogVisible = true
        this.getDialogVisible()
      },
      showDetailsDialog(row) {
        this.operation = 'details'
        this.detailsFormDisabled = true
        this.$emit('operationChange', this.operation)
        // Object.assign(this.updateFormData, row)
        this.detailsFormData = { ...row }
        this.dialogVisible = true
        this.getDialogVisible()
      },
      submit(itemInfo) {
        if (this.operation === 'add') {
          this.add(itemInfo)
        } else {
          this.update(itemInfo)
        }
      },
      add(itemInfo) {
        if (itemInfo) {
          this.addFunction(itemInfo).then((res) => {
            if (res.success) {
              this.dialogVisible = false
              this.$refs.dialogForm.reset()
              this.$baseMessage('添加成功', 'success')
              this.$emit('add-success')
              this.query(this.queryFormData)
              this.getDialogVisible()
            }
          })
        } else {
          this.dialogVisible = false
          this.$refs.dialogForm.reset()
          this.getDialogVisible()
        }
      },
      update(itemInfo) {
        this.updateFunction(itemInfo).then((res) => {
          if (res.success) {
            this.dialogVisible = false
            this.$baseMessage('修改成功', 'success')
            this.$emit('edit-success')
            this.query(this.queryFormData)
            this.getDialogVisible()
          }
        })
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
      },
      cancel() {
        this.dialogVisible = false
        this.reset()
      },
      getOperationButtons(row) {
        if (this.operationButtons && this.operationButtons.length > 0) {
          return this.operationButtons.filter((btn) => {
            return !btn.isShow || btn.isShow(row)
          })
        }
        return []
      },
      async operationBtnClick(operationBtn, row) {
        if (operationBtn.clickFunction) {
          await operationBtn.clickFunction(row)
          if (operationBtn.needRefresh) {
            this.query(this.queryFormData)
          }
        }
      },
      beforeClose(done) {
        this.dialogVisible = false
        if (this.operation === 'add' && this.addDialogBeforeClose) {
          this.addDialogBeforeClose()
        }
        this.getDialogVisible()
      },
      exportData() {
        if (this.exportIdentifier == 'FirstSampleReportExport') {
          if (
            !this.queryFormData.materialCode ||
            !this.queryFormData.orderId ||
            !this.queryFormData.workProcedureName ||
            !this.queryFormData.createTime
          ) {
            return this.$message.error(
              '请检查厂内料号、工单号、工站名称、检验日期是否输入'
            )
          }
        }
        if (this.exportIdentifier == 'ProcessConditionControlExport') {
          if (
            !this.queryFormData.materialCode ||
            !this.queryFormData.orderId ||
            !this.queryFormData.workProcedureName ||
            !this.queryFormData.checkTime ||
            this.queryFormData.createTimeInterval.length == 0
          ) {
            return this.$message.error(
              '请检查厂内料号、工单号、管制内容、检验日期、开始结束日期是否输入'
            )
          }
        }
        let exportFileName = this.exportFileName + '.xlsx'

        let params = {
          identifier: this.exportIdentifier,
          fileName: exportFileName,
          param: JSON.stringify(this.queryFormData)
        }
        if (this.exportFileType == '1') {
          params.fileName = this.exportFileName + '.zip'
          createZipExportTask(params).then((res) => {
            this.$confirm(
              '点击确认查看导出任务详情（仅支持导出50万条数据）',
              '创建导出任务成功',
              {
                confirmButtonText: '确认',
                cancelButtonText: '取消',
                type: 'success'
              }
            )
              .then(() => {
                this.$router.push({
                  name: 'FmList',
                  query: { fmTaskId: res.data.fmTaskId }
                })
              })
              .catch(() => {})
          })
          return
        }
        createExportTask(params).then((res) => {
          this.$confirm(
            '点击确认查看导出任务详情（仅支持导出50万条数据）',
            '创建导出任务成功',
            {
              confirmButtonText: '确认',
              cancelButtonText: '取消',
              type: 'success'
            }
          )
            .then(() => {
              this.$router.push({
                name: 'FmList',
                query: { fmTaskId: res.data.fmTaskId }
              })
            })
            .catch(() => {})
        })
      },
      getDialogVisible() {
        this.$emit('dialogVisible', this.dialogVisible)
      }
    }
  }
</script>

<style scoped lang="scss">
  .curd-page-container {
    padding-right: $base-padding * 2;
    padding-left: $base-padding * 2;
  }

  .query-form-class {
    margin-top: 20px;
  }

  .curd-table-class {
    margin-top: 20px;
  }

  .query-form-title,
  .table-title {
    position: relative;
    padding-left: 10px;
    margin: 20px 0;
    font-weight: bold;

    &::before {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      display: block;
      width: 2px;
      content: '';
      background-color: #4d8cf7;
      border-radius: 0 2px 2px 0;
    }
  }

  .curd-page-splitter {
    height: 10px;
    width: 100%;
    background-color: #f7f7f7;
  }

  .curd-page-tool-bar {
    display: inline-flex;
    align-items: center;
    width: 100%;
    background-color: white;
    padding-left: 20px;

    > * {
      padding-left: 5px;
      padding-right: 5px;
    }
  }
</style>
