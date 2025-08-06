<!--  工艺路线管理 -->
<template>
  <div>
    <curd-page
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :headerAction="false"
      checkbox
      ref="curdPage"
      @onSelect="handleSelectionChange"
      :tableTitle="tableTitle"
      :operation-width="operationWidth"
    >
      <template #more-operations="scope">
        <el-button
          @click.native.stop="editFun(scope.row, 'edit')"
          :disabled="updateBtnIsClickable(scope.row)"
        >
          修改
        </el-button>
        <el-button @click.native.stop="manHourFun(scope.row)">
          调整工时/产能
        </el-button>
        <el-button @click.native.stop="manpowerFun(scope.row)">
          计算人力
        </el-button>
        <el-button @click.native.stop="editFun(scope.row, 'details')">
          详情
        </el-button>
      </template>
      <template #more-actions>
        <el-row>
          <el-col :span="2" class="el_col_import">
            <custom-upload
              identifier="processRoute"
              template-file-name="工艺路线模板文件"
            >
              <el-button>导入</el-button>
            </custom-upload>
          </el-col>
          <el-button @click="operation('check')">审核</el-button>
          <el-button @click="operation('noCheck')">反审核</el-button>
          <el-button @click="operation('del')">删除</el-button>
        </el-row>
      </template>
    </curd-page>
    <custom-result
      :dialogVisible="resultVisible"
      :tableData="resultInfo.result"
      :tableColumns="resultTableColums"
      :success-total="resultInfo.successTotal"
      :fail-total="resultInfo.failTotal"
      @onClose="closeCustomResult"
    ></custom-result>
  </div>
</template>

<script>
  import { pageQuery, handle, edit } from '@/api/processRoute/processRoute'

  export default {
    name: 'ProcessRoute',
    data() {
      return {
        operationWidth: '350',
        rTitle: 'edit',
        handleInfo: {
          type: 1,
          ids: []
        },
        resultInfo: {
          successTotal: 0,
          failTotal: 0,
          result: []
        },
        resultVisible: false,
        tableTitle: '工艺路线列表',
        pageQueryFunction: pageQuery,
        // addFunction: add,
        editFunction: edit,
        queryFormData: {
          code: '',
          name: '',
          materialCode: '',
          materialName: '',
          status: '',
          createNickname: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'code', placeholder: '单据编号' },
          { itemType: 'input', prop: 'name', placeholder: '工艺名称' },
          { itemType: 'input', prop: 'materialCode', placeholder: '物料编号' },
          { itemType: 'input', prop: 'materialName', placeholder: '物料名称' },
          {
            itemType: 'select',
            prop: 'status',
            placeholder: '单据状态',
            enum: 'DOCUMENT_STATUS'
          },
          { itemType: 'input', prop: 'createNickname', placeholder: '创建人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            span: 2
          }
        ],
        tableColumns: [
          { label: '单据编号', prop: 'code' },
          { label: '单据状态', prop: 'status', enumType: 'DOCUMENT_STATUS' },
          { label: '工艺名称', prop: 'name' },
          { label: '工序', prop: 'stepNum' },
          { label: '物料编码', prop: 'materialCode' },
          { label: '物料名称', prop: 'materialName' },
          { label: '创建人', prop: 'createUser' },
          { label: '创建时间', prop: 'createTime' }
        ],
        selectedMaterial: [], //选中的数据
        resultTableColums: [
          { label: '操作', prop: 'operation', width: 160 },
          {
            label: '状态',
            prop: 'result',
            enumType: 'HANDLE_RESULT_STATUS',
            width: 80
          },
          { label: '信息', prop: 'info' }
        ],
        detailsFormConfig: [],
        detailsFormData: {
          code: '',
          name: '',
          factoryName: '',
          status: '',
          materialCode: '',
          materialName: '',
          createTime: '',
          updateTime: ''
        }
      }
    },
    methods: {
      updateBtnIsClickable(val) {
        if (val.status == 2) {
          return false
        }
        return true
      },
      closeCustomResult(val) {
        if (!val) {
          this.resultVisible = false
        }
      },
      editFun(data, type) {
        this.$router.push({
          path: 'processRouteEdit', //跳转路径
          query: {
            //参数
            type: type,
            data: JSON.stringify(data)
          }
        })
      },
      manHourFun(data) {
        this.$router.push({
          path: 'processRouteManHour', //跳转路径
          query: {
            //参数
            data: JSON.stringify(data)
          }
        })
      },
      manpowerFun(data) {
        this.$router.push({
          path: 'processRouteManpower', //跳转路径
          query: {
            //参数
            data: JSON.stringify(data)
          }
        })
      },
      handleSelectionChange(val) {
        console.log(val)
        this.selectedMaterial = val
      },
      async operation(type) {
        if (this.selectedMaterial.length <= 0) {
          this.$message.warning('请选择数据！')
          return
        }
        this.handleInfo.ids = []
        //审核
        if (type == 'check') {
          this.handleInfo.type = 1
        }

        //反审核
        if (type == 'noCheck') {
          this.handleInfo.type = 2
        }

        //删除
        if (type == 'del') {
          this.handleInfo.type = 3
        }

        console.log('selectedMaterial', this.selectedMaterial)
        await this.selectedMaterial.forEach((item, index) => {
          this.handleInfo.ids.push(item.id)
        })

        console.log('handleInfo', this.handleInfo)
        await handle(this.handleInfo)
          .then((res) => {
            if (res && res.success) {
              this.resultInfo = res.data
              this.$refs['curdPage'].query(this.queryFormData)
              this.resultVisible = true
            }
          })
          .catch((err) => {
            this.$message.error(err.message)
          })

        this.selectedMaterial = []
        this.handleInfo.ids = []
      },
      deleteRow(row) {
        alert(1)
        this.$confirm('确定要删除吗？')
          .then((_) => {
            this.delFunction(row).then((res) => {
              if (res.success) {
                this.$baseMessage('删除成功', 'success')
                this.query(this.queryFormData)
              }
            })
          })
          .catch((_) => {})
      }
    }
  }
</script>

<style scoped>
  .el_col_import {
    margin-left: -68px;
  }
</style>
