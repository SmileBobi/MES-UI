<template>
  <div>
    <curd-page
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :update-form-config="updateFormConfig"
      :update-form-rules="updateFormRules"
      :update-function="editFunction"
      :update-form-column="2"
      dialogWidth="850px"
      curdFormLabelWidth="110px"
      @operationChange="operationChange"
      operation-width="150px"
    >
      <template #more-actions>
        <quality-upload
          identifier="sizeTestData"
          template-file-name="尺寸测试数据模板文件"
        >
          <el-button style="margin-right: 10px">导入</el-button>
        </quality-upload>
        <el-button @click="onExport(1)">生成预览</el-button>
        <el-button @click="onExport(2)">导出</el-button>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery, edit } from '@/api/qualityAssurance/sizeTest'
  import { sizeExport, sizePreview } from '@/api/qualityAssurance/export'
  import { mapGetters } from 'vuex'
  export default {
    data() {
      return {
        pageQueryFunction: pageQuery,
        operation: '',
        queryFormData: {
          materialCode: '',
          produce: '',
          machineNumber: '',
          inspector: '',
          createNickname: '',
          standard: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'materialCode', placeholder: '物料编码' },
          { itemType: 'input', prop: 'produce', placeholder: '制造站别' },
          { itemType: 'input', prop: 'machineNumber', placeholder: '机器编号' },
          { itemType: 'input', prop: 'standard', placeholder: '尺寸标准' },
          { itemType: 'input', prop: 'inspector', placeholder: '检验员' },
          {
            itemType: 'input',
            prop: 'createNickname',
            placeholder: '提交人'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ],
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '物料编码', prop: 'materialCode' },
          { label: '制造站别', prop: 'produce' },
          { label: '尺寸标准', prop: 'standard' },
          { label: '规格', prop: 'norms' },
          { label: '规格上限', prop: 'normsUpperLimit' },
          { label: '规格中心', prop: 'normsCore' },
          { label: '规格下限', prop: 'normsLowerLimit' },
          { label: '测试值', prop: 'testValue' },
          { label: '机器编号', prop: 'machineNumber' },
          { label: '检验员', prop: 'inspector' },
          { label: '提交时间', prop: 'createTime' },
          { label: '提交人', prop: 'createUser' }
        ],
        updateFormRules: {
          testValue: [
            { required: true, message: '测试值必填', trigger: 'blur' }
          ]
        }
      }
    },
    computed: {
      updateFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'materialCode',
            label: '物料编号',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'produce',
            label: '制造站别',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'standard',
            label: '尺寸标准',
            disabled: true
          },

          {
            itemType: 'input',
            prop: 'testValue',
            label: '测试值'
          }
        ]
      }
    },
    mounted() {
      console.log(this.userId, 'id')
    },
    methods: {
      operationChange(operation) {
        this.operation = operation
      },
      editFunction(data) {
        return edit(data)
      },
      onExport(i) {
        if (!this.queryFormData.materialCode) {
          return this.$message.error('请输入物料编码')
        }
        if (!this.queryFormData.produce) {
          return this.$message.error('请输入制造站别')
        }
        if (this.queryFormData.createTimeInterval.length == 0) {
          return this.$message.error('请选择时间')
        }
        // let data = {
        //   materialCode: this.queryFormData.materialCode,
        //   produce: this.queryFormData.produce,
        //   beginTime: this.queryFormData.createTimeInterval[0],
        //   endTime: this.queryFormData.createTimeInterval[1]
        // }
        let data = this.queryFormData
        data.beginTime = this.queryFormData.createTimeInterval[0]
        data.endTime = this.queryFormData.createTimeInterval[1]
        if (i == 2) {
          sizeExport(data).then((res) => {
            this.$confirm(
              '点击确认查看导出任务详情（仅支持导出50万条数据）',
              '创建导出任务成功',
              {
                confirmButtonText: '确认',
                cancelButtonText: '取消',
                type: 'success'
              }
            )
              .then(() => {
                this.$router.push({
                  name: 'FmList',
                  query: { fmTaskId: res.data }
                })
              })
              .catch(() => {})
          })
        } else {
          sessionStorage.setItem(
            'queryFormData',
            JSON.stringify(this.queryFormData)
          )
          sizePreview(data).then((res) => {
            this.$router.push({
              name: 'ExportPreview',
              query: {
                data: JSON.stringify(res.data)
              }
            })
          })
        }
      }
    },
    beforeRouteEnter(to, from, next) {
      next((vm) => {
        if (from.path == '/exportPreview') {
          let data = JSON.parse(sessionStorage.getItem('queryFormData'))
          console.log(data)
          vm.queryFormData = data
          sessionStorage.removeItem('queryFormData')
        }
      })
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
