<template>
  <div>
    <curd-page
      ref="pageRef"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :header-action="false"
      :showOperation="false"
      :initTableData="true"
    >
      <template #more-actions>
        <el-button @click="exportData('列表数据', 'scrapOrderExport')">
          导出列表数据
        </el-button>
        <el-button @click="exportData('报废单', 'RejectsScrapOrderExport')">
          导出报废单
        </el-button>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/badOrder'
  import { createExportTask } from '@/api/fm'
  export default {
    data() {
      return {
        pageQueryFunction: pageQuery,
        queryFormData: {
          orderId: '',
          materialCode: '',
          materialProductionCode: '',
          createNickname: '',
          operationTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'orderId', placeholder: '订单编号' },
          { itemType: 'input', prop: 'materialCode', placeholder: '物料编号' },
          {
            itemType: 'input',
            prop: 'materialProductionCode',
            placeholder: '序列号'
          },
          { itemType: 'input', prop: 'createNickname', placeholder: '操作人' },
          {
            itemType: 'datePicker',
            prop: 'operationTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '创建时间',
            endPlaceholder: '创建时间'
          }
        ],
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '订单编号', prop: 'orderId' },
          { label: '物料编号', prop: 'materialCode' },
          { label: '序列号', prop: 'materialProductionCode' },
          { label: 'NG工站', prop: 'reportTypeDesc' },
          { label: '操作类型', prop: 'operationTypeDesc' },
          { label: '异常编码', prop: 'errorCode' },
          { label: '异常原因', prop: 'errorReason' },
          { label: '操作人 ', prop: 'operationUsername' },
          { label: '操作时间 ', prop: 'operationTime' }
        ]
      }
    },
    mounted() {
      let start = this.dayjs().subtract(7, 'day').format('YYYY-MM-DD HH:mm:ss')
      let end = this.dayjs().format('YYYY-MM-DD HH:mm:ss')
      this.queryFormData.operationTimeInterval = [start, end]
    },
    methods: {
      exportData(name, type) {
        let exportFileName = name + '.xlsx'
        if (!this.queryFormData.orderId) {
          return this.$message.error('请输入订单编号')
        }
        let params = {
          identifier: type,
          fileName: exportFileName,
          param: JSON.stringify(this.queryFormData)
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
      }
    }
  }
</script>

<style scoped></style>
