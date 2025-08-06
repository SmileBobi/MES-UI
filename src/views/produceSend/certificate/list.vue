<template>
  <div>
    <curd-page
      ref="pageRef"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :checkbox="true"
      @onSelect="checkboxSelect"
      operation-width="200px"
    >
      <template #more-actions>
        <certificate-operation
          :title="'新增'"
          :type="'add'"
          :disabled="false"
          :materialList="materialList"
          :identifier="'add'"
          :upload-function="uploadFun"
          @subSuc="curdQuery"
        ></certificate-operation>
        <el-row>
          <el-button
            style="margin-left: 10px"
            @click="operation('check')"
            :disabled="printDisable"
          >
            审核
          </el-button>
          <el-button @click="operation('noCheck')" :disabled="printDisable">
            反审核
          </el-button>
        </el-row>
      </template>
      <template #more-operations="scope">
        <!-- <el-button @click="addFile(scope.row)">新增文件</el-button> -->
        <el-button @click="detailFile(scope.row)">文件详情</el-button>
      </template>
    </curd-page>

    <el-dialog
      title="文件详情"
      :visible.sync="detailVisible"
      destroy-on-close
      append-to-body
    >
      <custom-table
        :columns="fileTableColumns"
        :data="fileTableData"
        show-operation
        operation-width="200px"
      >
        <template #default="scope">
          <el-button type="text" @click="fileClick(scope.row, 'view')">
            查看
          </el-button>
          <el-button type="text" @click="fileClick(scope.row, 'download')">
            下载
          </el-button>
          <el-button
            :disabled="detailData.billState != 2"
            type="text"
            @click="fileClick(scope.row, 'del')"
          >
            删除
          </el-button>
        </template>
      </custom-table>
      <flex
        inline
        justify="flex-end"
        align-items="center"
        style="margin-top: 20px"
      >
        <el-button @click="detailVisible = false">关闭</el-button>
      </flex>
    </el-dialog>
  </div>
</template>

<script>
  import { mapGetters } from 'vuex'
  import {
    pageQuery,
    certificateUploadFile,
    batchHandle,
    queryList,
    del
  } from '@/api/certificate'
  import CertificateOperation from '@/components/CertificateOperation'
  import { queryAll } from '@/api/material/material'
  export default {
    name: 'UserList',
    components: { CertificateOperation },

    data() {
      return {
        selected: [],
        roleOption: [],
        fileList: [],
        selectedMaterial: [], //选中的数据
        materialList: [],
        uploadFun: certificateUploadFile,
        handleInfo: {
          operationType: 1,
          identifyingList: []
        },
        detailData: {},
        visible: false,
        printDisable: true,
        detailVisible: false,
        pageQueryFunction: pageQuery,
        batchHandleFun: batchHandle,
        uploadForm: {
          materialCode: '',
          materialName: ''
        },
        queryFormData: {
          code: '',
          billState: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'code', placeholder: '物料编码' },
          {
            itemType: 'select',
            prop: 'billState',
            placeholder: '单据状态',
            enum: 'REVIEW_STATUS'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ],
        tableColumns: [
          { label: '物料编码', prop: 'code' },
          { label: '物料名称', prop: 'name' },
          {
            label: '单据状态',
            prop: 'billState',
            enumType: 'DOCUMENT_STATUS',
            type: 'button'
          },
          { label: '文件数', prop: 'fileNum' },
          { label: '创建时间', prop: 'createTime' },
          { label: '审核时间', prop: 'processTime' },
          { label: '创建人', prop: 'createUserName' }
        ],
        addFormData: {
          nickname: '',
          phone: ''
        },
        addFormConfig: [
          { itemType: 'input', prop: 'nickname', label: '用户姓名' },
          { itemType: 'input', prop: 'phone', label: '移动电话' }
        ],
        addFormRules: {
          nickname: [
            { required: true, message: '用户姓名不能为空', trigger: 'blur' },
            { max: 5, message: '用户姓名不能超过五位', trigger: 'blur' }
          ],
          phone: [
            { required: true, message: '移动电话不能为空', trigger: 'blur' },
            { max: 11, message: '移动电话不能超过  11位', trigger: 'blur' }
          ]
        },
        fileTableData: [],
        fileTableColumns: [{ label: '文件名称', prop: 'fileName' }]
      }
    },
    computed: {
      ...mapGetters({
        token: 'user/accessToken'
      }),
      uploadParam() {
        return {
          identifier: 'editAppend',
          materialCode: this.uploadForm.materialCode,
          materialName: this.uploadForm.materialName
        }
      }
    },
    mounted() {
      this.initMaterialList()
    },
    methods: {
      initMaterialList() {
        queryAll().then((res) => {
          this.materialList = res.data
        })
      },
      async operation(type) {
        if (this.selectedMaterial.length <= 0) {
          this.$message.warning('请选择数据！')
          return
        }

        //审核
        if (type === 'check') {
          this.handleInfo.operationType = 10
        }

        //反审核
        if (type === 'noCheck') {
          this.handleInfo.operationType = 20
        }
        this.handleInfo.identifyingList = []

        await this.selectedMaterial.forEach((item, index) => {
          this.handleInfo.identifyingList.push(item.code)
        })
        await batchHandle(this.handleInfo)
          .then((res) => {
            if (res && res.success) {
              this.$message(res.data.resultInfo[0].message)
              this.resultInfo = res.data
              this.curdQuery()
              this.resultVisible = true
            }
          })
          .catch((err) => {
            this.$message.error(err.message)
          })

        this.selectedMaterial = []
        this.handleInfo.identifyingList = []
      },
      curdQuery() {
        this.$refs.pageRef.query()
      },
      checkboxSelect(data) {
        this.selectedMaterial = data
        console.log('check:', data)
        if (this.selectedMaterial.length == 1) {
          this.printDisable = false
        } else if (this.selectedMaterial.length > 1) {
          this.$message.warning('请选择一条数据进行操作！')
          this.printDisable = true
        } else {
          this.printDisable = true
        }
      },
      // addFile(row) {
      //   this.visible = true
      //   console.log(row)
      //   this.uploadForm.materialCode = row.code
      //   this.uploadForm.materialName = row.name
      // },
      // handleBeforeUpload(file) {
      //   let isLt100M = file.size / 1024 / 1024 < 100
      //   if (!isLt100M) {
      //     this.$baseMessage('不能超过100M', 'error')
      //     return false
      //   }
      // },
      // handleSuccess(response, file) {
      //   if (response.success) {
      //     console.log('response', response)
      //     this.$refs.upload.clearFiles()
      //     this.$baseMessage('添加成功', 'success')
      //     this.$emit('subSuc')
      //     this.visible = false
      //     this.uploadForm = {
      //       materialName: '',
      //       materialCode: ''
      //     }
      //   } else {
      //     this.$baseMessage('添加失败 ' + response.message, 'error')
      //     file.status = 'ready'
      //   }
      // },
      // handleError(err) {
      //   this.$baseMessage('系统异常' + err, 'error')
      // },
      // async submit() {
      //   await this.$refs.upload.submit()
      // },
      detailFile(row) {
        this.fileTableData = []
        this.detailData = row
        let data = {
          certificateId: row.id
        }
        queryList(data).then((res) => {
          console.log(res)
          this.fileTableData = res.data
          this.detailVisible = true
        })
      },
      fileClick(row, type) {
        if (type === 'del') {
          this.$confirm('确定要删除吗？')
            .then(() => {
              let data = {
                id: row.id
              }
              del(data).then((res) => {
                if (res.success) {
                  this.$baseMessage('删除成功', 'success')
                  this.detailFile(this.detailData)
                  this.curdQuery()
                }
              })
            })
            .catch(() => {})
        } else {
          window.open(row.fileAddress, '_blamk')
        }
      }
    }
  }
</script>

<style scoped></style>
