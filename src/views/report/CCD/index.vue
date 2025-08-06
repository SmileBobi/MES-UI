<!--  CCD报工 -->
<template>
  <div>
    <curd-page
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :headerAction="false"
      ref="curdPage"
      checkbox
      @onSelect="handleSelectionChange"
      :tableTitle="tableTitle"
      :details-form-config="detailsFormConfig"
      :details-form-column="2"
      dialog-width="900px"
      export-identifier="CCDReportExport"
      export-file-name="CCD报工数据"
      :point-details-form-config="true"
      :operation-width="operationWidth"
    >
      <template #more-operations="scope">
        <el-button @click.native.stop="showImgDialog(scope.row)">
          点位图
        </el-button>
        <el-button
          @click.native.stop="reportLockFun(scope.row)"
          v-permissions="'ReportLockBtn'"
        >
          {{ scope.row.reportLock == 1 ? '解锁' : '锁定' }}
        </el-button>
      </template>
      <template #more-actions>
        <el-col :span="2" class="el_col_import">
          <custom-upload
            identifier="CCDReportImport"
            template-file-name="CCD报工模板文件"
            v-permissions="'CCDImport'"
          >
            <el-button>导入</el-button>
          </custom-upload>
        </el-col>
      </template>
    </curd-page>

    <el-dialog
      :title="imgDialogTitle"
      :visible.sync="imgVisible"
      width="800px"
      destroy-on-close
      append-to-body
    >
      <div :style="{ height: divHeight }">
        <div
          class="el-col-24"
          v-for="(item, index) in pointDetailsData"
          style="width: 50%; height: 300px; margin-top: 10px"
        >
          <span class="span-msg">
            点位{{ item.serialNum }}: {{ item.result == 1 ? 'OK' : 'NG' }}
          </span>
          <p class="span-msg">图片路径：{{ item.fileAddress }}</p>
          <el-tooltip
            class="item"
            effect="dark"
            :content="ngMsgDetail"
            placement="top-start"
          >
            <span class="span-msg">{{ item.result == 1 ? '' : ngMsg }}</span>
          </el-tooltip>
          <el-image
            class="el-img"
            :src="item.fileAddress"
            fit="contain"
            :preview-src-list="srcList"
          />
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  // import {pageQuery} from "@/api/CCD"
  import { reportLockedFun } from '@/api/report/report'
  import { pageQuery } from '@/api/esReport'
  import { allProductionLine } from '@/api/productionLine'

  export default {
    name: 'CCD',
    data() {
      return {
        divHeight: 0,
        showImg: false,
        imgVisible: false, //点位详情
        imgDialogTitle: '点位详情',
        operationWidth: '230px',
        tableTitle: '报工明细',
        pageQueryFunction: pageQuery,
        productionLineList: [],
        queryFormData: {
          orderId: '',
          materialProductionCode: '',
          materialCode: '',
          result: '',
          reportType: '1002',
          operationTimeInterval: [],
          reportLock: '',
          createNickname: '',
          errorCode: '',
          operationType: '',
          productionLineId: '',
          equipmentId: ''
        },

        tableColumns: [
          { label: '单据编号', prop: 'reportId' },
          { label: '订单编号', prop: 'orderId' },
          { label: '序列号', prop: 'materialProductionCode' },
          { label: '料号', prop: 'materialCode' },
          { label: '产线', prop: 'productionLineName' },
          { label: '设备', prop: 'equipmentName' },
          { label: '设备ID', prop: 'equipmentId' },
          { label: '操作类型', prop: 'operationTypeDesc' },
          { label: '结果', prop: 'result', enumType: 'OK_NG' },
          { label: '异常编码', prop: 'errorCode' },
          { label: '异常原因', prop: 'errorReason' },
          {
            label: '锁定状态',
            prop: 'reportLock',
            enumType: 'REPORT_LOCK_STATE'
          },
          {
            label: '解绑状态',
            prop: 'unbindSign',
            enumType: 'UNBIND_STATUS'
          },
          { label: '报工时间', prop: 'operationTime' },
          { label: '负责人', prop: 'operationUsername', width: 100 }
        ],
        detailsFormConfig: [
          {
            itemType: 'input',
            disabled: true,
            label: '单据编号',
            prop: 'reportId'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '订单编号',
            prop: 'orderId'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '序列号',
            prop: 'materialProductionCode'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '料号',
            prop: 'materialCode'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '产线',
            prop: 'productionLineName'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '设备',
            prop: 'equipmentName'
          },
          {
            itemType: 'select',
            disabled: true,
            label: '结果',
            prop: 'result',
            enum: 'OK_NG'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '异常编码',
            prop: 'errorCode'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '异常原因',
            prop: 'errorReason'
          },
          {
            itemType: 'select',
            disabled: true,
            label: '锁定状态',
            prop: 'reportLock',
            enum: 'REPORT_LOCK_STATE'
          },
          {
            itemType: 'input',
            disabled: true,
            label: '报工时间',
            prop: 'operationTime'
          }
          // {
          //   itemType: 'input',
          //   disabled: true,
          //   label: '负责人',
          //   prop: 'operationUsername'
          // }
        ],
        selectedMaterial: [], //选中的数据
        pointDetailsData: [], //点位详细数据
        srcList: [],
        ngMsg: '',
        ngMsgDetail: ''
      }
    },
    computed: {
      queryFormConfig() {
        return [
          { itemType: 'input', prop: 'orderId', placeholder: '订单编号' },
          {
            itemType: 'input',
            prop: 'materialProductionCode',
            placeholder: '序列号'
          },
          { itemType: 'input', prop: 'materialCode', placeholder: '料号' },

          {
            itemType: 'select',
            prop: 'productionLineId',
            options: this.productionLineList,
            placeholder: '产线'
          },
          { itemType: 'input', prop: 'equipmentId', placeholder: '设备ID' },
          {
            itemType: 'select',
            prop: 'result',
            placeholder: '结果',
            enum: 'OK_NG'
          },
          {
            itemType: 'datePicker',
            prop: 'operationTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            span: 1
          },
          {
            itemType: 'select',
            prop: 'reportLock',
            placeholder: '锁定状态',
            enum: 'REPORT_LOCK_STATE'
          },
          {
            itemType: 'select',
            prop: 'operationType',
            placeholder: '操作类型',
            enum: 'OPERATE_TYPE'
          },
          { itemType: 'input', prop: 'errorCode', placeholder: '异常编码' },
          { itemType: 'input', prop: 'createNickname', placeholder: '负责人' }
        ]
      }
    },
    mounted() {
      allProductionLine().then((res) => {
        this.productionLineList = res.data.map((item) => {
          return {
            label: item.name,
            value: item.productionLineId
          }
        })
      })
    },
    methods: {
      handleSelectionChange(val) {
        this.selectedMaterial = []
        this.selectedMaterial = val
      },
      ellipsis(value) {
        if (!value) return ''
        if (value.length > 8) {
          return value.slice(0, 20) + '...'
        }
        return value
      },
      showImgDialog(row) {
        this.ngMsg = ''
        this.ngMsgDetail = ''
        this.srcList = []
        this.pointDetailsData = []
        this.ngMsgDetail = '不良原因:' + row.errorCode + '/' + row.errorReason
        this.ngMsg = this.ellipsis(this.ngMsgDetail)
        if (row.imgList == null) {
          this.$message({
            type: 'warning',
            message: '未查询到图片数据'
          })
          return
        }
        this.pointDetailsData = row.imgList
        this.pointDetailsData.forEach((item, index) => {
          this.srcList.push(item.fileAddress)
        })
        let lineNum = Math.ceil(this.pointDetailsData.length / 2)
        this.divHeight = lineNum * 300 + 'px'
        this.imgVisible = true
      },
      reportLockFun(row) {
        let msg = ''
        if (row.reportLock == 1) {
          msg = '解锁'
        } else {
          msg = '锁定'
        }
        this.$confirm('此操作将' + msg + '该报工数据, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            let data = {
              reportId: row.reportId,
              reportLock: row.reportLock
            }
            reportLockedFun(data)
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
    },
    created() {
      let start = this.dayjs().subtract(7, 'day').format('YYYY-MM-DD HH:mm:ss')
      let end = this.dayjs().format('YYYY-MM-DD HH:mm:ss')
      this.queryFormData.operationTimeInterval = [start, end]
    }
  }
</script>

<style scoped>
  .el_col_import {
    margin-left: -68px;
  }

  .span-msg {
    margin-left: 10px;
  }

  .el-img {
    margin-top: 10px;
    width: 350px;
    height: 200px;
  }
  .el_col_import {
    margin-left: 10px;
  }
</style>
