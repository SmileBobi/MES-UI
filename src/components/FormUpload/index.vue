<template>
  <el-upload
    v-bind="$attrs"
    action="fm-service/fm/gaugeUpload"
    :data="uploadParam"
    ref="upload"
    nam="file"
    :multiple="false"
    :file-list="fileList"
    :show-file-list="false"
    :on-success="handleSuccess"
    :on-change="handleFileChange"
    :on-error="handleError"
    :headers="{ token: token }"
    accept=".xls,.xlsx,pdf"
  >
    <el-input placeholder="请选择需要引入的文件" v-model="fileName">
      <i slot="append" class="el-icon-plus" />
    </el-input>
  </el-upload>
</template>

<script>
  import { mapGetters } from 'vuex'
  export default {
    name: 'CustomUpload',
    // props: {
    //   identifier: { type: String, required: true }
    // },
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
          // identifier: this.identifier,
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
      handleSuccess(response, file) {
        console.log('1111')
        if (response.success) {
          console.log('response', response)
          this.$emit('url', response.data.fileAddress)
          this.$refs.upload.clearFiles()
          this.$baseMessage('上传成功', 'success')
        } else {
          this.$baseMessage('上传失败 ' + response.message, 'error')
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
