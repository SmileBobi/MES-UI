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
      operationWidth="500px"
    >
      <template #more-actions>
        <el-button @click="onEdit('add')">新增</el-button>
      </template>
      <template #more-operations="scope">
        <el-button @click="optionFun('1', scope.row)">预览试卷</el-button>
        <el-button
          @click="optionFun('2', scope.row)"
          :disabled="scope.row.status !== '1'"
        >
          发卷
        </el-button>
        <el-button
          @click="optionFun('3', scope.row)"
          :disabled="scope.row.status === '3'"
        >
          收卷
        </el-button>
        <el-button @click="optionFun('4', scope.row)">查看考试员工</el-button>
        <el-button @click="onEdit('edit', scope.row)">编辑</el-button>
        <el-button @click="delRow(scope.row)">删除</el-button>
      </template>
    </curd-page>
    <el-dialog
      title="查看考试人员"
      :visible.sync="userVisible"
      width="50%"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <el-form :model="userData" size="medium" label-width="100px">
        <el-form-item label="考试人员" required>
          <el-select
            style="width: 85%"
            v-model="userData.userIds"
            multiple
            filterable
            placeholder="请选择"
            :disabled="userDisabled"
          >
            <el-option
              v-for="item in userList"
              :key="item.userId"
              :label="item.nickname + ',' + item.phone"
              :value="item.userId"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click.native="onSavePendingUserIds()">确定</el-button>
        <el-button type="default" @click="userVisible = false">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import {
    pageQuery,
    del,
    savePendingUserIds,
    distributePapers,
    collectPapers
  } from '@/api/testPaperList/list'
  import { listAvailable } from '@/api/user'

  export default {
    data() {
      return {
        pageQueryFunction: pageQuery,
        queryFormData: {
          paperName: '',
          createNickname: '',
          createTimeInterval: [],
          updateUserName: '',
          updateTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'paperName', placeholder: '试卷名称' },
          { itemType: 'input', prop: 'createNickname', placeholder: '创建人' },
          { itemType: 'input', prop: 'updateUserName', placeholder: '修改人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '创建开始时间',
            endPlaceholder: '创建结束时间'
          },
          {
            itemType: 'datePicker',
            prop: 'updateTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '修改开始时间',
            endPlaceholder: '修改结束时间'
          }
        ],
        tableColumns: [
          { label: '试卷编码', prop: 'paperId' },
          { label: '试卷名称', prop: 'paperName' },

          { label: '试题数', prop: 'questionCount' },
          { label: '答题时间（分钟）', prop: 'examDuration', width: '140' },
          { label: '试卷状态', prop: 'status', enumType: 'PAPER_TYPE' },
          { label: '选择人数', prop: 'userCount' },
          { label: '创建人', prop: 'createUser' },
          { label: '创建时间', prop: 'createTime' },
          { label: '修改人', prop: 'updateUser' },
          { label: '修改时间', prop: 'updateTime' }
        ],
        selectedMaterial: [], //选中的数据
        userData: {
          userIds: [],
          paperId: ''
        },
        userVisible: false,
        userList: [],
        userDisabled: false
      }
    },
    computed: {},

    methods: {
      initListAvailable() {
        if (this.userList.length === 0)
          listAvailable().then((res) => {
            this.userList = res.data
          })
        this.userVisible = true
      },
      optionFun(i, row) {
        if (i === '1') {
          this.$router.push({
            path: 'testPaperPreview', //跳转路径
            query: {
              type: '0',
              data: JSON.stringify(row)
            }
          })
        }
        if (i === '2') {
          this.$confirm('是否发卷?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              let data = {
                paperId: row.paperId
              }
              distributePapers(data).then((res) => {
                if (res && res.success) {
                  this.$refs['curdPage'].query(this.queryFormData)
                  this.$message({
                    type: 'success',
                    message: '操作成功!'
                  })
                }
              })
            })
            .catch(() => {
              this.$message({
                type: 'info',
                message: '已取消操作'
              })
            })
        }
        if (i === '3') {
          let data = {
            paperId: row.paperId
          }
          collectPapers(data).then((res) => {
            console.log(res)
            this.$message.success('收卷成功')
            this.$refs.curdPage.query(this.queryFormData)
          })
        }
        if (i === '4') {
          if (row.status == 2 || row.status == 3) {
            this.userDisabled = true
          } else {
            this.userDisabled = false
          }
          this.userData.paperId = row.paperId
          this.userData.userIds = row.pendUserIds
          this.initListAvailable()
        }
      },
      onSavePendingUserIds() {
        let data = this.userData
        savePendingUserIds(data).then(() => {
          this.$message.success('操作成功')
          this.$refs.curdPage.query(this.queryFormData)
          this.userVisible = false
        })
      },
      onEdit(type, data) {
        this.$router.push({
          path: 'testPaperOrganize', //跳转路径
          query: {
            type: type,
            data: JSON.stringify(data)
          }
        })
      },
      delRow(row) {
        this.$confirm('是否删除该条数据', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            let data = {
              id: row.id
            }
            del(data).then((res) => {
              if (res && res.success) {
                this.$refs['curdPage'].query(this.queryFormData)
                this.$message({
                  type: 'success',
                  message: '操作成功!'
                })
              }
            })
          })
          .catch(() => {
            this.$message({
              type: 'info',
              message: '已取消操作'
            })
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
