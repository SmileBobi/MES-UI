<template>
  <div>
    <el-button @click="showDialog($event)">{{ title }}</el-button>
    <el-dialog
      title="数据引入"
      :visible.sync="visible"
      destroy-on-close
      width="800px"
      append-to-body
    >
      <div>
        <el-form :model="form" :inline="true">
          <el-form-item label="物料编码">
            <filter-select
              v-model="form.materialCode"
              :options="materialList"
              option-label="code"
              option-value="code"
              @change="materialCodeChang"
              :disabled="disabled"
            ></filter-select>
          </el-form-item>
          <el-form-item label="物料名称">
            <el-input v-model="form.materialName" disabled></el-input>
          </el-form-item>
        </el-form>
      </div>
      <div>
        <el-upload
          action="fm-service/fm/upload"
          ref="upload"
          name="file"
          multiple
          :file-list="fileList"
          :on-success="handleSuccess"
          :on-error="handleError"
          :before-upload="handleBeforeUpload"
          :headers="{ token: token }"
          accept=".jpg,.png"
        >
          <el-button slot="trigger" size="small" type="primary">
            选取文件
          </el-button>
          <div slot="tip" class="el-upload__tip">
            只能上传jpg/png文件，且不超过500kb
          </div>
        </el-upload>
      </div>

      <flex
        inline
        justify="flex-end"
        align-items="center"
        style="margin-top: 20px"
      >
        <el-button type="primary" @click="submit">确定</el-button>
        <el-button @click="visible = false">取消</el-button>
      </flex>
    </el-dialog>
  </div>
</template>

<script>
  import { mapGetters } from 'vuex'
  import FilterSelect from '@/components/FilterSelect'
  import { detail } from '@/api/material/material'
  export default {
    name: 'CustomUpload',
    components: { FilterSelect },
    props: {
      title: { type: String },
      type: { type: String },
      disabled: { type: Boolean },
      materialList: { type: Array },
      detailData: { type: Object },
      identifier: { type: String, required: true },
      uploadFunction: Function
    },
    data() {
      return {
        fileList: [],
        fileAddress: [],
        visible: false,
        defaultSlot: undefined,
        filesLength: 0,
        form: {
          materialName: '',
          materialCode: ''
        }
      }
    },
    watch: {
      detailData() {
        console.log(this.detailData)
      }
    },
    computed: {
      ...mapGetters({
        token: 'user/accessToken'
      })
    },
    mounted() {},
    methods: {
      showDialog() {
        this.visible = true
        this.fileList = []
        this.fileAddress = []
        this.form = {
          materialName: '',
          materialCode: ''
        }
      },
      materialCodeChang(val) {
        let data = {
          materialCode: val
        }
        detail(data).then((res) => {
          this.form.materialName = res.data.name
        })
      },
      handleBeforeUpload(file) {
        let isLt100M = file.size / 1024 / 1024 < 100
        if (!isLt100M) {
          this.$baseMessage('不能超过100M', 'error')
          return false
        }
      },
      async handleSuccess(response, file) {
        if (response.success) {
          this.fileAddress.push({
            fileAddress: response.data.fileAddress,
            fileName: response.data.fileName,
            originalFileName: response.data.originalFileName
          })
        } else {
          this.$baseMessage('添加失败 ' + response.message, 'error')
          file.status = 'ready'
        }
      },
      handleError(err) {
        this.$baseMessage('系统异常' + err, 'error')
      },
      async submit() {
        console.log(this.fileAddress)
        let data = {
          fileAddress: this.fileAddress,
          materialCode: this.form.materialCode,
          materialName: this.form.materialName
        }
        this.uploadFunction(data).then((res) => {
          if (res.success) {
            this.$baseMessage('添加成功', 'success')
            this.visible = false
            this.$emit('subSuc')
            this.$refs.upload.clearFiles()
          } else {
            this.$baseMessage('添加失败 ' + res.message, 'error')
          }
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
