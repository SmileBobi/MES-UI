<template>
  <div>
    <curd-page
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :headerAction="false"
      ref="curdPage"
      operation-width="160px"
      operationWidth="200px"
    >
      <template #more-operations="scope">
        <el-button
          @click="optionFun('1', scope.row)"
          :disabled="disabledFun(scope.row)"
        >
          开始考试
        </el-button>
        <el-button
          @click="optionFun('2', scope.row)"
          :disabled="scope.row.examStatus != 3"
        >
          查看得分
        </el-button>
      </template>
    </curd-page>
    <el-dialog
      title="提示"
      :visible.sync="dialogVisible"
      width="30%"
      :before-close="handleClose"
    >
      <p style="text-align: center">您的成绩为</p>
      <p style="text-align: center">
        <span style="font-size: 30px">{{ scoreData }}</span>
        分
      </p>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import { pageQuery, getScore } from '@/api/testPaperList/person'
  import dayjs from 'dayjs'

  export default {
    data() {
      return {
        pageQueryFunction: pageQuery,
        queryFormData: {
          paperName: '',
          createNickname: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'paperName', placeholder: '试卷名称' },
          { itemType: 'input', prop: 'createNickname', placeholder: '创建人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '创建开始时间',
            endPlaceholder: '创建结束时间'
          }
        ],
        tableColumns: [
          { label: '试卷编码', prop: 'paperId' },
          { label: '试卷名称', prop: 'paperName' },
          { label: '试题数', prop: 'questionCount' },
          { label: '答题时间（分钟）', prop: 'examDuration', width: '140' },
          { label: '试卷状态', prop: 'paperStatus', enumType: 'PAPER_TYPE' },
          { label: '考试状态', prop: 'examStatus', enumType: 'EXAM_TYPE' },
          { label: '创建人', prop: 'createUser' },
          { label: '创建时间', prop: 'createTime' }
        ],

        dialogVisible: false,
        scoreData: 0
      }
    },
    computed: {},

    methods: {
      disabledFun(row) {
        this.timerFun(row)
        if (row.examStatus === '3') {
          return true
        }
        if (row.startTime && this.timerFun(row) >= row.examDuration) {
          return true
        }

        return false
      },
      timerFun(row) {
        let time1 = dayjs().format('YYYY-M-DD HH:mm:ss')
        let time2 = row.startTime
        let d1 = dayjs(time1)
        let d2 = dayjs(time2)
        return d1.diff(d2, 'minute')
      },
      optionFun(type, row) {
        if (type === '1') {
          this.$router.push({
            path: 'testPaperPreview', //跳转路径
            query: {
              type: '1',
              data: JSON.stringify(row)
            }
          })
        } else {
          let data = {
            paperId: row.paperId,
            userId: row.userId
          }
          getScore(data).then((res) => {
            this.dialogVisible = true
            this.scoreData = res.data
          })
        }
      },
      handleClose() {
        this.dialogVisible = false
      }
    }
  }
</script>

<style scoped>
  .el_col_import {
    margin-left: -68px;
  }
</style>
