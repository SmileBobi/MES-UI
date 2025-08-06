<!--   -->
<template>
  <div>
    <curd-page
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :add-form-config="addFormConfig"
      :add-form-data="addFormData"
      :add-form-rules="addFormRules"
      :add-function="addFunction"
      :del-function="delRow"
      curdFormLabelWidth="100px"
      @operationChange="operationChange"
      operation-width="150px"
      :add-form-slots="addFormSlots"
    >
      <template v-slot:fileAddress="scope">
        <el-upload
          action="fm-service/fm/uploadFile"
          :data="uploadParam"
          ref="uploadpdf"
          nam="file"
          :file-list="pdfFileList"
          :show-file-list="false"
          :on-success="handleSuccessPdf"
          :on-change="handleFileChangePdf"
          :on-error="handleErrorPdf"
          :headers="{ token: token }"
          accept=".pdf"
        >
          <el-input
            placeholder="请选择需要引入的文件"
            v-model="addFormData.fileName"
          >
            <i slot="append" class="el-icon-plus" />
          </el-input>
        </el-upload>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery, add, del } from '@/api/serviceItem'
  import { mapGetters } from 'vuex'
  export default {
    data() {
      return {
        pageQueryFunction: pageQuery,
        addFunction: add,
        fileName: '',
        pdfFileList: [],
        queryFormData: {
          content: '',
          createNickname: ''
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'content', placeholder: '保养项内容' },
          { itemType: 'input', prop: 'createNickname', placeholder: '创建人' }
        ],
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '保养项内容', prop: 'content' },
          { label: '保养SOP', prop: 'fileAddress', type: 'button' },
          { label: '创建时间', prop: 'createTime' },
          { label: '创建人', prop: 'createUserName' }
        ],

        addFormData: {
          content: '',
          fileAddress: '',
          fileName: ''
        },
        addFormSlots: [
          {
            slotName: 'fileAddress',
            curdSlotName: 'fileAddress'
          }
        ],
        addFormRules: {
          content: [
            { required: true, message: '保养项内容必填', trigger: 'blur' }
          ],
          fileAddress: [
            { required: true, message: '保养SOP必填', trigger: 'blur' }
          ]
        }
      }
    },
    computed: {
      ...mapGetters({
        token: 'user/accessToken'
      }),
      uploadParam() {
        return {
          identifying: JSON.stringify(Date.now())
        }
      },
      addFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'content',
            label: '保养项内容'
          },
          {
            itemType: 'input',
            prop: 'fileAddress',
            label: '保养SOP',
            hasSlot: true
          }
        ]
      }
    },
    mounted() {},
    methods: {
      operationChange(operation) {
        this.operation = operation
      },
      handleSuccessPdf(response, file) {
        if (response.success) {
          console.log('response', response)
          this.addFormData.fileName = response.data.fileName
          this.addFormData.fileAddress = response.data.fileAddress
          this.$baseMessage('上传成功', 'success')
        } else {
          this.$baseMessage('上传失败 ' + response.message, 'error')
          file.status = 'ready'
        }
      },
      handleFileChangePdf(file, fileList) {
        if (fileList.length > 0) {
          this.pdfFileList = [fileList[fileList.length - 1]]
        }
      },
      handleErrorPdf(err) {
        this.$baseMessage('系统异常' + err, 'error')
      },
      delRow(data) {
        let param = {
          id: data.id
        }
        return del(param)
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
