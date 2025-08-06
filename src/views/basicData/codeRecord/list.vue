<!--  喷码重绘  -->
<template>
  <div>
    <curd-page
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :headerAction="false"
      ref="curdPage"
      :tableTitle="tableTitle"
      dialog-width="900px"
      :show-operation="false"
      checkbox
      @onSelect="handleSelectionChange"
    >
      <template #more-actions>
        <el-row>
          <el-button @click="operation()">失效重喷</el-button>
        </el-row>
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
  import { pageQuery, expireRespray } from '@/api/codeRecord'

  export default {
    name: 'Material',
    data() {
      return {
        resultVisible: false,
        resultInfo: {
          successCount: 0,
          failCount: 0,
          resultInfo: []
        },
        resultTableColums: [
          { label: '操作', prop: 'operation', width: 160 },
          {
            label: '状态',
            prop: 'result',
            enumType: 'HANDLE_RESULT_STATUS',
            width: 80
          },
          { label: '信息', prop: 'message' }
        ],
        pageQueryFunction: pageQuery,
        queryFormData: {
          serialNumber: '',
          orderId: '',
          createNickname: '',
          createTimeInterval: []
        },
        selectedMaterial: [],
        queryFormConfig: [
          {
            itemType: 'input',
            prop: 'serialNumber',
            placeholder: '序列号'
          },
          {
            itemType: 'input',
            prop: 'orderId',
            placeholder: '订单号'
          },
          { itemType: 'input', prop: 'createNickname', placeholder: '生产人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ],
        tableColumns: [
          { label: '序号', prop: 'id', width: 80 },
          { label: '序列号', prop: 'serialNumber' },
          { label: '明码', prop: 'plainCode' },
          { label: '订单号', prop: 'orderId' },
          { label: '生效状态', prop: 'statusDesc' },
          { label: '生产时间', prop: 'createTime' },
          { label: '生成人', prop: 'createUser' }
        ]
      }
    },
    methods: {
      handleSelectionChange(val) {
        this.selectedMaterial = []
        this.selectedMaterial = val
      },
      operation() {
        if (this.selectedMaterial.length <= 0) {
          this.$message.warning('请选择数据！')
          return
        }
        let data = {
          identifyingList: []
        }
        this.selectedMaterial.forEach((item, index) => {
          data.identifyingList.push(item.serialNumber)
        })
        expireRespray(data).then((res) => {
          if (res && res.success) {
            this.resultInfo = res.data
            this.$refs['curdPage'].query(this.queryFormData)
            this.resultVisible = true
          }
        })
      }
    }
  }
</script>

<style scoped>
  .el_col_import {
    margin-left: -68px;
  }
</style>
