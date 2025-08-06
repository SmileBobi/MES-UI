<template>
  <div>
    <curd-page
      ref="pageRef"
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
      :details-form-config="detailsFormConfig"
      :header-action="false"
      :del-function="delRow"
      export-identifier="gaugeExport"
      export-file-name="治具数据"
      :checkbox="true"
      @onSelect="checkboxSelect"
      :update-btn-is-clickable="updateIsClick"
      curdFormLabelWidth="100px"
      operationWidth="500px"
    >
      <template #more-actions>
        <batch-handler
          :batch-handle-fun="batchHandleFun"
          :selected-data="selected"
          :is-review="true"
          identifying="gaugeCode"
          @curdQuery="curdQuery"
        ></batch-handler>
      </template>
      <template #more-operations="scope">
        <el-button @click="startUpkeep(scope.row)">保养</el-button>
        <el-button @click="endUpkeep(scope.row)">结束保养</el-button>
        <el-button @click="gaugeRecord(scope.row)">保养记录</el-button>
      </template>
    </curd-page>
    <el-dialog
      title="保养记录"
      :visible.sync="showGaugeRecord"
      @close="recordClose"
      width="60%"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <custom-table
        :columns="recordTableColumns"
        :data="recordData"
        :total="recordTotal"
        :page-index="pageConfig.pageIndex"
        :page-size="pageConfig.pageSize"
        @page-change="handlePageChange"
        @size-change="handlePageSizeChange"
        toolbar
      ></custom-table>
    </el-dialog>
  </div>
</template>

<script>
  import {
    pageQuery,
    add,
    edit,
    del,
    batchHandle,
    endGaugeUpkeep,
    addGaugeUpkeep,
    recordPageQuery
  } from '@/api/tcoGauge'

  export default {
    name: 'tcoGauge',
    data() {
      const validChar = (rule, value, callback) => {
        if (value !== '') {
          const rule = /^[A-Za-z0-9]/
          if (!rule.test(value)) {
            callback(new Error('治具编码只支持数字和英文！'))
          } else {
            callback()
          }
        }
      }
      const validNumber = (rule, value, callback) => {
        if (value !== '') {
          const rule = /^[0-9]+$/
          if (!rule.test(value)) {
            callback(new Error('序列号上限只支持正整数！'))
          } else {
            callback()
          }
        }
      }
      return {
        selected: [],
        pageQueryFunction: pageQuery,
        addFunction: add,
        editFunction: edit,
        batchHandleFun: batchHandle,
        showGaugeRecord: false,
        queryFormData: {
          gaugeName: '',
          gaugeCode: '',
          status: null,
          gaugeStatus: null,
          workshopId: '',
          createTimeInterval: [],
          createNickname: ''
        },
        recordQueryData: {
          gaugeCode: ''
        },
        recordTotal: 0,
        recordData: [],
        recordTableColumns: [
          { label: '使用次数', prop: 'useCount', width: 150 },
          { label: '保养开始时间', prop: 'startTime' },
          { label: '保养结束时间', prop: 'endTime' },
          { label: '保养人', prop: 'createUserName', width: 150 }
        ],
        pageConfig: {
          pageIndex: 1,
          pageSize: 10
        },
        tableColumns: [
          { label: '治具编号', prop: 'gaugeCode', width: 160 },
          { label: '治具名称', prop: 'gaugeName', width: 160 },
          { label: '单据状态', prop: 'statusDesc', width: 80 },
          { label: '治具状态', prop: 'gaugeStatusDesc', width: 80 },
          { label: '保养周期', prop: 'maintainCycle', width: 80 },
          { label: '当前使用次数', prop: 'useCount', width: 110 },
          { label: '上次保养次数', prop: 'lastMaintainCount', width: 110 },
          { label: '下次保养次数', prop: 'estimateMaintainCount', width: 110 },
          {
            label: '距离下次保养还剩次数',
            prop: 'surplusUseCount',
            width: 160
          },
          { label: '创建时间', prop: 'createTime', width: 160 },
          { label: '创建人', prop: 'createUserName', width: 80 },
          { label: '修改人', prop: 'updateUserName', width: 80 }
        ],
        addFormData: {
          gaugeCode: '',
          gaugeName: '',
          serialNumberUpperLimit: ''
        },
        addFormRules: {
          gaugeCode: [
            { required: true, message: '治具编号不能为空', trigger: 'blur' },
            {
              min: 2,
              max: 30,
              message: '治具编号长度在 2 到 30 个字符',
              trigger: 'blur'
            },
            { validator: validChar, trigger: 'blur' }
          ],
          gaugeName: [
            { required: true, message: '治具名称不能为空', trigger: 'blur' },
            {
              min: 2,
              max: 50,
              message: '治具名称长度在 2 到 50 个字符',
              trigger: 'blur'
            }
          ],

          maintainCycle: [
            { required: true, message: '保养周期不能为空', trigger: 'blur' },
            { validator: validNumber, trigger: 'blur' }
          ]
        },
        updateFormRules: {
          gaugeCode: [
            { required: true, message: '治具编号不能为空', trigger: 'blur' },
            {
              min: 2,
              max: 30,
              message: '治具编号长度在 2 到 30 个字符',
              trigger: 'blur'
            },
            { validator: validChar, trigger: 'blur' }
          ],
          gaugeName: [
            { required: true, message: '治具名称不能为空', trigger: 'blur' },
            {
              min: 2,
              max: 50,
              message: '治具名称长度在 2 到 50 个字符',
              trigger: 'blur'
            }
          ],

          maintainCycle: [
            { required: true, message: '保养周期不能为空', trigger: 'blur' },
            { validator: validNumber, trigger: 'blur' }
          ]
        }
      }
    },
    computed: {
      addFormConfig() {
        return [
          { itemType: 'input', prop: 'gaugeCode', label: '治具编号' },
          { itemType: 'input', prop: 'gaugeName', label: '治具名称' },
          { itemType: 'input', prop: 'maintainCycle', label: '保养周期' }
        ]
      },
      updateFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'gaugeCode',
            label: '治具编号',
            disabled: true
          },
          { itemType: 'input', prop: 'gaugeName', label: '治具名称' },
          { itemType: 'input', prop: 'maintainCycle', label: '保养周期' }
        ]
      },
      detailsFormConfig() {
        return [
          { itemType: 'input', prop: 'gaugeCode', label: '治具编号' },
          { itemType: 'input', prop: 'gaugeName', label: '治具名称' },
          {
            itemType: 'select',
            prop: 'status',
            label: '单据状态',
            enum: 'REVIEW_STATUS',
            disabled: true
          },
          {
            itemType: 'select',
            prop: 'status',
            label: '治具状态',
            enum: 'GAUGE_STATUS',
            disabled: true
          }
        ]
      },
      queryFormConfig() {
        return [
          { itemType: 'input', prop: 'gaugeCode', placeholder: '治具编号' },
          { itemType: 'input', prop: 'gaugeName', placeholder: '治具名称' },
          {
            itemType: 'select',
            prop: 'status',
            placeholder: '单据状态',
            enum: 'REVIEW_STATUS'
          },
          {
            itemType: 'select',
            prop: 'gaugeStatus',
            placeholder: '治具状态',
            enum: 'GAUGE_STATUS'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          },
          { itemType: 'input', prop: 'createNickname', placeholder: '创建人' }
        ]
      }
    },
    mounted() {},
    methods: {
      recordClose() {
        this.recordQueryData.gaugeCode = ''
      },
      handlePageChange(pageIndex) {
        this.pageConfig.pageIndex = pageIndex
        this.recordQuery()
      },
      handlePageSizeChange(pageSize) {
        this.pageSize = pageSize
        this.recordQuery()
      },
      gaugeRecord(row) {
        this.showGaugeRecord = true
        this.recordQueryData.gaugeCode = row.gaugeCode
        this.recordQuery()
      },
      recordQuery() {
        let params = {
          gaugeCode: this.recordQueryData.gaugeCode,
          pageSize: this.pageConfig.pageSize,
          pageIndex: this.pageConfig.pageIndex
        }
        recordPageQuery(params).then((res) => {
          this.recordData = res.data.data
          this.recordTotal = res.data.total
          this.pageConfig.pageIndex = res.data.pageIndex
          this.pageConfig.pageSize = res.data.pageSize
        })
      },
      startUpkeep(row) {
        let params = {
          gaugeCode: row.gaugeCode
        }
        addGaugeUpkeep(params).then(() => {
          this.$message.success('保养成功')
          this.curdQuery()
        })
      },
      endUpkeep(row) {
        let params = {
          gaugeCode: row.gaugeCode
        }
        endGaugeUpkeep(params).then(() => {
          this.$message.success('结束保养成功')
          this.curdQuery()
        })
      },
      curdQuery() {
        this.$refs.pageRef.query()
      },
      checkboxSelect(data) {
        this.selected = data
      },
      updateIsClick: function (val) {
        let element = this.$enum.getEnumList('REVIEW_STATUS')
        return element && element[0].value === val.status
      },
      delRow(data) {
        let param = {
          gaugeCode: data.gaugeCode
        }
        return del(param)
      }
    }
  }
</script>

<style scoped></style>
