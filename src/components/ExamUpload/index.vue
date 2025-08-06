<template>
  <div>
    <slot />
    <el-dialog
      title="数据引入"
      :visible.sync="visible"
      destroy-on-close
      width="600px"
      append-to-body
    >
      <div>
        <el-radio-group v-model="pictureResult" v-if="type == 1">
          <el-radio label="OK">OK</el-radio>
          <el-radio label="NG">NG</el-radio>
        </el-radio-group>
        <h3>{{ type == 1 ? '引入图片' : '引入文件' }}</h3>

        <el-upload
          action="#"
          ref="imgFile"
          nam="file"
          :auto-upload="false"
          multiple
          :file-list="imgFileList"
          :show-file-list="false"
          :on-change="handleFileChange"
          :before-upload="handleBeforeUpload"
          :headers="{ token: token }"
          :accept="type == 1 ? '.jpg,.png' : '.xls,.xlsx'"
          :limit="1000"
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
        v-if="type == 1"
        inline
        justify="space-between"
        align-items="center"
        style="margin-top: 20px"
      >
        仅支持上传PNG,PNEG,JPG,JPEG类型图片
      </flex>
      <flex
        v-else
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
        <el-button @click="close">取消</el-button>
      </flex>
      <flex v-if="uploadSuccess" inline align-items="center">
        <el-button type="success" icon="el-icon-check" circle></el-button>
        <h2>上传成功{{ count }}条数据</h2>
      </flex>
    </el-dialog>
  </div>
</template>

<script>
  import { download } from '@/utils/download'
  import { downloadTemplate } from '@/api/fm'
  import { add } from '@/api/skillExam/testPaper'
  import { mapGetters } from 'vuex'
  export default {
    name: 'CustomUpload',
    props: {
      type: { type: String, required: true },
      // identifier: { type: String, required: true },
      // exportIdentifier: { type: String, required: true },
      templateFileName: { type: String, default: '模板文件' },
      scopeId: { type: String, required: true },
      machineTypeName: { type: String, required: true }
    },

    data() {
      return {
        imgFileList: [],
        visible: false,
        defaultSlot: undefined,
        fileName: '',
        uploadSuccess: false,
        count: 0,
        visibleResult: false,
        isPicture: '',
        questionType: '',
        pictureResult: 'OK'
      }
    },
    computed: {
      ...mapGetters({
        token: 'user/accessToken'
      })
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
        if (!this.type || !this.scopeId) {
          return
        }
        this.imgFileList = []
        this.fileName = ''
        this.uploadSuccess = false
        this.visible = true
      },
      handleBeforeUpload(file) {
        let isLt100M = file.size / 1024 / 1024 < 100
        if (!isLt100M) {
          this.$baseMessage('不能超过100M', 'error')
          return false
        }
      },
      handleSuccess(response, file) {
        if (response.success) {
          this.uploadSuccessTaskId = response.data.fmTaskId
          this.$refs.upload.clearFiles()
          this.$baseMessage('上传成功', 'success')
          this.$emit('submitChange', response)
          this.resultData = response.data.zipBatchEntity
          this.visible = false
          this.visibleResult = true
        } else {
          // this.uploadSuccess = false
          this.uploadSuccessTaskId = ''
          this.$baseMessage('导入失败 ' + response.message, 'error')
          file.status = 'ready'
        }
      },
      handleFileChange(file, fileList) {
        this.uploadSuccess = false
        this.imgFileList.push(file.raw)
        // console.log(this.imgFileList)
        this.fileName = ''
        fileList.forEach((item) => {
          this.fileName += item.name + '，'
        })
      },
      handleError(err) {
        this.$baseMessage('系统异常' + err, 'error')
      },
      submit() {
        let data = {
          files: this.imgFileList,
          isPicture: this.type == 1 ? '1' : '0',
          questionType: this.type,
          scopeId: this.scopeId,
          machineTypeName: this.machineTypeName,
          pictureResult: this.pictureResult
        }
        add(data).then((res) => {
          this.$baseMessage('上传成功', 'success')
          this.count = res.data
          this.uploadSuccess = true
          this.imgFileList = []
          this.fileName = ''
          this.$emit('submitChange')
        })
      },
      close() {
        this.imgFileList = []
        this.fileName = ''
        this.visible = false
        this.uploadSuccess = false
        this.$emit('close')
      },
      downloadTemplateFile() {
        let params = {
          identifier:
            this.type == 2
              ? 'ExamChoiceQuestionImport'
              : 'ExamJudgeQuestionImport'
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
