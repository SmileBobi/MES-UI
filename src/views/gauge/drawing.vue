<!--   -->
<template>
  <div>
    <curd-page
      ref="curdPage"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      curdFormLabelWidth="100px"
      operation-width="150px"
    >
      <template #more-actions>
        <el-button @click="upLoadDialogVisible = true">上传</el-button>
      </template>
      <template #more-operations="scope">
        <el-button
          type="text"
          @click="openUrl(scope.row.sheetFileAddress)"
          size="medium"
        >
          下载
        </el-button>
        <el-button type="text" @click="delRow(scope.row)" size="medium">
          删除
        </el-button>
      </template>
    </curd-page>
    <el-dialog
      title="数据引入"
      :visible.sync="upLoadDialogVisible"
      width="40%"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <el-upload
        action="fm-service/fm/gaugeBatchUpload"
        ref="upload"
        nam="file"
        multiple
        :file-list="fileList"
        :show-file-list="false"
        :on-success="handleSuccess"
        :on-change="handleFileChange"
        :on-error="handleError"
        :before-upload="handleBeforeUpload"
        :headers="{ token: token }"
        accept=".pdf"
      >
        <el-input
          style="width: 400px"
          placeholder="请选择需要引入的文件"
          v-model="fileName"
        >
          <i slot="append" class="el-icon-plus" />
        </el-input>
      </el-upload>
      <span slot="footer" class="dialog-footer">
        <el-button @click.native.preven="upLoadSub()">确定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import { pageQuery, del } from '@/api/drawing'
  import { mapGetters } from 'vuex'
  export default {
    computed: {
      ...mapGetters({
        token: 'user/accessToken'
      })
    },
    data() {
      return {
        pageQueryFunction: pageQuery,
        upLoadDialogVisible: false,
        fileList: [],
        fileName: '',
        queryFormData: {
          sheetCode: '',
          sheetName: '',
          createUserName: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'sheetCode', placeholder: '图纸编码' },
          { itemType: 'input', prop: 'sheetName', placeholder: '图纸名称' },
          { itemType: 'input', prop: 'createUserName', placeholder: '上传人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            span: 1
          }
        ],
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '图纸编码', prop: 'sheetCode' },
          { label: '图纸名称', prop: 'sheetName' },
          { label: '上传时间', prop: 'createTime' },
          { label: '上传人', prop: 'createUserName' }
        ]
      }
    },
    mounted() {},
    methods: {
      //上传
      handleBeforeUpload(file) {
        console.log(file)
        let isLt100M = file.size / 1024 / 1024 < 100
        if (!isLt100M) {
          this.$baseMessage('不能超过100M', 'error')
          return false
        }
      },
      handleSuccess(response, file) {
        if (response.success) {
          console.log('response', response)
          this.$baseMessage('上传成功', 'success')
        } else {
          this.$baseMessage('上传失败 ' + response.message, 'error')
          file.status = 'ready'
        }
      },
      handleFileChange(file, fileList) {
        console.log(fileList)
        let name = ''
        fileList.forEach((item) => {
          console.log(item.name)
          name += item.name + ','
        })
        console.log(name)
        this.fileName = name
      },
      handleError(err) {
        this.$baseMessage('系统异常' + err, 'error')
      },
      upLoadSub() {
        this.fileName = ''
        this.$refs.pageRef.query(this.queryFormData)
        this.$refs.upload.clearFiles()
        this.upLoadDialogVisible = false
      },
      openUrl(url) {
        console.log(url)
        window.open(url, 'blank')
      },
      delRow(data) {
        this.$confirm('此操作将删除该数据, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            let param = {
              sheetCode: data.sheetCode
            }
            del(param)
              .then((res) => {
                if (res && res.success) {
                  this.$refs['curdPage'].query(this.queryFormData)
                  this.$message({
                    type: 'success',
                    message: '操作成功!'
                  })
                }
              })
              .catch((err) => {
                this.$message.error(err.message)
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

<style>
  .messageBox .el-message-box__content {
    border-top: 1px solid #ebeef5;
    border-bottom: 1px solid #ebeef5;
    height: 50px;
  }
  .el-message-box__message p {
    line-height: 50px;
  }
  .messageBox .el-message-box__btns {
    padding: 20px 15px 0;
  }
</style>
