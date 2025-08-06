<template>
  <div>
    <slot />
    <el-dialog
      title="数据引入"
      :visible.sync="visible"
      destroy-on-close
      width="800px"
      append-to-body
    >
      <div>
        <h3>引入模式</h3>
        <el-radio v-model="importType" :label="0">追加</el-radio>
        <el-radio v-model="importType" :label="1">覆盖</el-radio>
      </div>
      <div>
        <h3>引入文件</h3>
        <el-upload
          action="fm-service/fm/createImportTask"
          :data="uploadParam"
          ref="upload"
          nam="file"
          :auto-upload="false"
          :multiple="false"
          :file-list="fileList"
          :show-file-list="false"
          :on-success="handleSuccess"
          :on-change="handleFileChange"
          :on-error="handleError"
          :before-upload="handleBeforeUpload"
          :headers="{ token: token }"
          accept=".xls,.xlsx"
        >
          <el-input
            style="width: 400px"
            placeholder="请选择需要引入的文件"
            v-model="fileName"
          >
            <i slot="append" class="el-icon-plus" />
          </el-input>
        </el-upload>
      </div>
      <flex
        inline
        justify="space-between"
        align-items="center"
        style="margin-top: 20px"
      >
        说明：数据文件须符合模板要求，若无模板请下载
        <el-button type="text" @click="downloadTemplateFile">
          下载引入模板
        </el-button>
      </flex>
      <flex
        inline
        justify="flex-end"
        align-items="center"
        style="margin-top: 20px"
      >
        <el-button type="primary" @click="submit">引入数据</el-button>
        <el-button @click="visible = false">取消</el-button>
      </flex>
      <flex v-if="uploadSuccess" inline align-items="center">
        上传成功，
        <el-button @click="toFmList" type="text">查看导入任务</el-button>
      </flex>
    </el-dialog>
  </div>
</template>

<script>
  import { downloadTemplate } from '@/api/fm'
  import { download } from '@/utils/download'
  import { mapGetters } from 'vuex'

  export default {
    name: 'CustomUpload',
    props: {
      identifier: { type: String, required: true },
      templateFileName: { type: String, default: '模板文件' }
    },
    data() {
      return {
        fileList: [],
        visible: false,
        defaultSlot: undefined,
        importType: 0,
        fileName: '',
        uploadSuccess: false,
        uploadSuccessTaskId: ''
      }
    },
    computed: {
      ...mapGetters({
        token: 'user/accessToken'
      }),
      uploadParam() {
        let param = {
          importType: this.importType
        }
        return {
          identifier: this.identifier,
          param: JSON.stringify(param)
        }
      }
    },
    mounted() {
      if (this.$slots.default) {
        this.defaultSlot = this.$slots.default[0].elm
      }
      if (this.defaultSlot) {
        this.defaultSlot.addEventListener('click', this.showDialog, false)
      }
    },
    methods: {
      showDialog() {
        this.visible = true
      },
      handleBeforeUpload(file) {
        let isExcel =
          file.type === 'application/vnd.ms-excel' ||
          file.type ===
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        if (!isExcel) {
          this.$baseMessage('只能导入Excel文件', 'error')
          return false
        }
        let isLt100M = file.size / 1024 / 1024 < 100
        if (!isLt100M) {
          this.$baseMessage('不能超过100M', 'error')
          return false
        }
      },
      handleSuccess(response, file) {
        if (response.success) {
          console.log('response', response)
          this.uploadSuccess = true
          this.uploadSuccessTaskId = response.data.fmTaskId
          this.$refs.upload.clearFiles()
          this.$baseMessage('上传成功', 'success')
        } else {
          this.uploadSuccess = false
          this.uploadSuccessTaskId = ''
          this.$baseMessage('导入失败 ' + response.message, 'error')
          file.status = 'ready'
        }
      },
      handleFileChange(file, fileList) {
        console.log(fileList)
        this.fileName = file.name
        if (fileList.length > 0) {
          this.fileList = [fileList[fileList.length - 1]]
        }
      },
      handleError(err) {
        this.$baseMessage('系统异常' + err, 'error')
      },
      submit() {
        this.$refs.upload.submit()
      },
      toFmList() {
        this.$router.push({
          name: 'FmList',
          query: { fmTaskId: this.uploadSuccessTaskId }
        })
      },
      downloadTemplateFile() {
        let params = {
          identifier: this.identifier
        }
        downloadTemplate(params).then((res) => {
          let fileName = this.templateFileName.endsWith('.xlsx')
            ? this.templateFileName
            : this.templateFileName + '.xlsx'
          download(res, fileName)
        })
      }
    },
    beforeDestroy() {
      if (this.defaultSlot) {
        this.defaultSlot.removeEventListener('click', this.showDialog, false)
      }
    }
  }
</script>

<style>
  .el-dialog__body {
    padding-top: 10px;
  }

  .el-input-group__append {
    background-color: white;
  }
</style>
