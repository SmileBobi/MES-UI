<template>
  <div>
    <curd-page
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      query-form-label-width="120px"
      @reset="reset"
      :query-function="queryFunction"
      :table-columns="tableColumns"
    >
      <template #more-operations="scope">
        <el-button
          v-if="
            !scope.row.isSuccess &&
            scope.row.taskType === 1 &&
            scope.row.failFileName
          "
          @click="downloadFailFile(scope.row)"
        >
          下载失败文件
        </el-button>
        <el-button
          v-if="scope.row.isSuccess && scope.row.taskType === 2"
          @click="downloadExportFile(scope.row)"
        >
          下载导出文件
        </el-button>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery, getDownloadUrl } from '@/api/fm'

  export default {
    name: 'FmList',
    data() {
      return {
        queryFunction: pageQuery,
        queryFormData: {
          fmTaskId: '',
          taskType: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'fmTaskId', label: '任务ID' },
          {
            itemType: 'select',
            prop: 'taskType',
            label: '任务类型',
            enum: 'FM_TASK_TYPE'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            label: '创建时间',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ],
        tableColumns: [
          { label: '任务ID', prop: 'fmTaskId' },
          { label: '任务类型', prop: 'taskType', enumType: 'FM_TASK_TYPE' },
          { label: '文件名称', prop: 'originalFileName' },
          { label: '创建时间', prop: 'createTime' },
          { label: '状态', prop: 'status', enumType: 'FM_TASK_STATUS' },
          { label: '总数', prop: 'total' },
          { label: '失败数量', prop: 'failCount' },
          { label: '成功数量', prop: 'successCount' },
          { label: '执行时间', prop: 'executionTime' },
          { label: '完成时间', prop: 'completeTime' },
          { label: '是否成功', prop: 'isSuccess', enumType: 'YN' },
          { label: '异常', prop: 'errorMsg' }
        ]
      }
    },
    beforeMount() {
      let fmTaskId = this.$route.query.fmTaskId
      if (fmTaskId) {
        this.queryFormData.fmTaskId = fmTaskId
      }
    },
    methods: {
      downloadFile(fmTaskId, fileName) {
        let params = {
          fmTaskId: fmTaskId,
          fileName: fileName
        }
        getDownloadUrl(params).then((res) => {
          console.log(res)
          if (res.data) {
            window.location.href = res.data
          } else {
            this.$baseMessage('文件不存在，获取下载链接失败', error)
          }
        })
      },
      downloadFailFile(row) {
        console.log(row)
        this.downloadFile(row.fmTaskId, row.failFileName)
      },
      downloadExportFile(row) {
        this.downloadFile(row.fmTaskId, row.saveFileName)
      },
      reset() {
        this.queryFormData.fmTaskId = ''
      }
    }
  }
</script>

<style scoped></style>
