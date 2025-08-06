<template>
  <div style="display: inline">
    <el-dropdown
      style="margin-left: 10px"
      trigger="click"
      @command="handleCommand"
    >
      <el-button>
        业务操作
        <i class="el-icon-arrow-down el-icon--right"></i>
      </el-button>
      <el-dropdown-menu slot="dropdown">
        <el-dropdown-item
          :command="beforeHandleCommand(9)"
          :disabled="disabledFun(9)"
        >
          验收
        </el-dropdown-item>
        <el-dropdown-item
          :command="beforeHandleCommand(1)"
          :disabled="disabledFun(1)"
        >
          保养
        </el-dropdown-item>
        <el-dropdown-item
          :command="beforeHandleCommand(2)"
          :disabled="disabledFun(2)"
        >
          结束保养
        </el-dropdown-item>
        <el-dropdown-item
          :command="beforeHandleCommand(3)"
          :disabled="disabledFun(3)"
        >
          维修
        </el-dropdown-item>
        <el-dropdown-item
          :command="beforeHandleCommand(4)"
          :disabled="disabledFun(4)"
        >
          结束维修
        </el-dropdown-item>

        <el-dropdown-item
          :command="beforeHandleCommand(10)"
          :disabled="disabledFun(4)"
        >
          确认维修
        </el-dropdown-item>
        <el-dropdown-item
          :command="beforeHandleCommand(5)"
          :disabled="disabledFun(5)"
        >
          报废
        </el-dropdown-item>
        <el-dropdown-item
          :command="beforeHandleCommand(6)"
          :disabled="disabledFun(6)"
        >
          续用
        </el-dropdown-item>
      </el-dropdown-menu>
    </el-dropdown>
    <el-dropdown
      style="margin-left: 10px"
      trigger="click"
      @command="handleCommand"
    >
      <el-button>
        数据查询
        <i class="el-icon-arrow-down el-icon--right"></i>
      </el-button>
      <el-dropdown-menu slot="dropdown">
        <el-dropdown-item :command="beforeHandleCommand(7)">
          保养记录
        </el-dropdown-item>
        <el-dropdown-item :command="beforeHandleCommand(8)">
          维修记录
        </el-dropdown-item>
        <el-dropdown-item :command="beforeHandleCommand(11)">
          工程试做单
        </el-dropdown-item>
        <el-dropdown-item :command="beforeHandleCommand(12)">
          治具验收记录
        </el-dropdown-item>
        <el-dropdown-item :command="beforeHandleCommand(13)">
          点检记录
        </el-dropdown-item>
        <el-dropdown-item :command="beforeHandleCommand(14)">
          履历表
        </el-dropdown-item>
      </el-dropdown-menu>
    </el-dropdown>
    <!--  结束维修-->
    <el-dialog
      title="结束维修"
      :visible.sync="maintDialogVisible"
      width="50%"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <el-form :model="maintData" size="medium" label-width="100px">
        <el-form-item label="维修项" required>
          <el-select
            style="width: 85%"
            v-model="maintData.contentIds"
            multiple
            placeholder="请选择"
          >
            <el-option
              v-for="item in maintItem"
              :key="item.id"
              :label="item.content"
              :value="item.id"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="委托申请单" prop="result">
          <el-upload
            action="fm-service/center/gaugeMaintenanceRecord/uploadFile"
            :data="{ fileType: '委托申请单' }"
            ref="upload"
            nam="file"
            :multiple="false"
            :file-list="fileList"
            :show-file-list="false"
            :on-success="handleSuccess"
            :on-change="handleFileChange"
            :on-error="handleError"
            :before-upload="handleBeforeUpload"
            :headers="{ token: token }"
            accept=".xls,.xlsx,.pdf"
          >
            <el-input
              style="width: 400px"
              placeholder="请选择需要引入的文件"
              v-model="fileName"
            >
              <i slot="append" class="el-icon-plus" />
            </el-input>
          </el-upload>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click.native.preven="onMaintSubmit()">确定</el-button>
        <el-button type="default" @click="reset">重置</el-button>
        <el-button type="default" @click="cancel(1)">取消</el-button>
      </span>
    </el-dialog>
    <!-- 确认维修 -->
    <el-dialog
      title="确认维修"
      :visible.sync="confirmDialogVisible"
      width="50%"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <el-form :model="maintData" size="medium" label-width="80px">
        <el-form-item label="首检报告">
          <el-upload
            action="fm-service/center/gaugeMaintenanceRecord/uploadFile"
            :data="{ fileType: '首检报告' }"
            ref="upload"
            nam="file"
            :multiple="false"
            :file-list="fileList"
            :show-file-list="false"
            :on-success="handleSuccess"
            :on-change="handleFileChange"
            :on-error="handleError"
            :before-upload="handleBeforeUpload"
            :headers="{ token: token }"
            accept=".xls,.xlsx,.pdf"
          >
            <el-input
              style="width: 400px"
              placeholder="请选择需要引入的文件"
              v-model="fileName"
            >
              <i slot="append" class="el-icon-plus" />
            </el-input>
          </el-upload>
        </el-form-item>
        <el-form-item label="维修结果" prop="result">
          <el-select
            style="width: 85%"
            v-model="result"
            placeholder="请选择维修结果"
          >
            <el-option label="OK" value="1"></el-option>
            <el-option label="NG" value="0"></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click.native.preven="onConfirmSubmit()">确定</el-button>
        <el-button type="default" @click="reset">重置</el-button>
        <el-button type="default" @click="cancel(2)">取消</el-button>
      </span>
    </el-dialog>
    <!-- 验收 -->
    <el-dialog
      title="验收"
      :visible.sync="acceptDialogVisible"
      width="50%"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <el-form :model="acceptData" size="medium" label-width="120px">
        <el-form-item label="验收日期" required>
          <el-date-picker
            v-model="acceptData.date"
            type="datetime"
            placeholder="选择日期"
            value-format="yyyy-MM-dd HH:mm:ss"
            style="width: 96%"
          ></el-date-picker>
        </el-form-item>
        <el-form-item label="验收记录">
          <el-upload
            action="fm-service/center/gaugeMaintenanceRecord/uploadFile"
            :data="{ fileType: '验收记录' }"
            ref="upload"
            nam="file"
            :multiple="false"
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
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click.native.preven="onAcceptSubmit()">确定</el-button>
        <el-button type="default" @click="reset">重置</el-button>
        <el-button type="default" @click="cancel(3)">取消</el-button>
      </span>
    </el-dialog>
    <!-- 结束保养 -->
    <el-dialog
      title="结束保养"
      :visible.sync="endUpkeepDialogVisible"
      width="40%"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <el-form :model="acceptData" size="small" label-width="80px">
        <el-form-item label="保养项" required>
          <el-select
            style="width: 85%"
            v-model="upkeepData.ids"
            multiple
            placeholder="请选择"
          >
            <el-option
              v-for="item in upkeepList"
              :key="item.id"
              :label="item.content"
              :value="item.id"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click.native.preven="onEndUpkeepSubmit()">确定</el-button>
        <el-button type="default" @click="reset">重置</el-button>
        <el-button type="default" @click="endUpkeepDialogVisible = false">
          取消
        </el-button>
      </span>
    </el-dialog>
    <!-- 续用 -->
    <el-dialog
      title="续用"
      :visible.sync="continuedDialogVisible"
      width="40%"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <el-form
        ref="roleForm"
        :model="continuedData"
        size="medium"
        label-width="120px"
      >
        <!-- -->
        <el-form-item label="治具寿命上限">
          <el-input
            v-model="continuedData.lifeUpperLimit"
            placeholder="请输入内容"
            disabled
          ></el-input>
        </el-form-item>
        <el-form-item label="续用使用次数" required>
          <el-input
            v-model="continuedData.continueUseCount"
            placeholder="请输入内容"
          ></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click.native.preven="onContinuedSubmit()">确定</el-button>
        <el-button type="default" @click="reset">重置</el-button>
        <el-button type="default" @click="continuedDialogVisible = false">
          取消
        </el-button>
      </span>
    </el-dialog>
    <!-- //记录 -->
    <el-dialog
      :title="dialogTitle"
      :visible.sync="showGaugeRecord"
      width="60%"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <el-upload
        action="fm-service/fm/engineerFileUpload"
        :data="{ gaugeCode: row.gaugeCode, gaugeName: row.gaugeName }"
        ref="upload"
        nam="file"
        :multiple="false"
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
          v-if="recordUpload"
        >
          <i slot="append" class="el-icon-plus" />
        </el-input>
      </el-upload>
      <custom-table
        maintTableColumns
        :columns="recordTableColumns"
        :data="recordData"
        :total="recordTotal"
        :page-index="pageConfig.pageIndex"
        :page-size="pageConfig.pageSize"
        @page-change="handlePageChange"
        @size-change="handlePageSizeChange"
        toolbar
      ></custom-table>
    </el-dialog>
    <!-- 履历表 -->
    <el-dialog
      title="履历表"
      :visible.sync="resumeDialogVisible"
      width="40%"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <div class="resum_box">
        <p>
          <span>履历表</span>
          <printer
            :isEditPrintNum="true"
            editPrintNumToDefalut="1"
            style="margin-left: 10px"
            :print-data="printData"
            :print-type="printType"
          />
        </p>
        <p v-if="resumeData.sheetAddress">
          <span>图纸</span>
          <span>
            <el-button
              type="text"
              @click="openUrl(resumeData.sheetAddress)"
              size="medium"
            >
              下载
            </el-button>
            <!-- <el-button
              type="text"
              @click="print(resumeData.sheetAddress)"
              size="medium"
            >
              打印
            </el-button> -->
          </span>
        </p>
        <p v-if="resumeData.measurementDataAddress">
          <span>测量数据</span>
          <span>
            <el-button
              type="text"
              @click="openUrl(resumeData.measurementDataAddress)"
              size="medium"
            >
              下载
            </el-button>
          </span>
        </p>
        <p v-if="resumeData.acceptAddress">
          <span>验收记录</span>
          <span>
            <el-button
              type="text"
              @click="openUrl(resumeData.acceptAddress)"
              size="medium"
            >
              下载
            </el-button>
          </span>
        </p>
        <p v-if="resumeData.engineerAddress">
          <span>工程试做记录</span>
          <span>
            <el-button
              type="text"
              @click="openUrl(resumeData.engineerAddress)"
              size="medium"
            >
              下载
            </el-button>
          </span>
        </p>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click.native.preven="resumeDialogVisible = false">
          确定
        </el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
  import { formatTimeToStr } from '@/api/tcoRetrospect/labelPrint/labelPrint'
  import {
    addGaugeUpkeep,
    recordPageQuery,
    addGaugeMaintenance,
    addGaugeScrap,
    gaugeMaintenanceItems,
    endGaugeMaintenance,
    addGaugeContinuedUse,
    maintenanceRecordPageQuery,
    maintenanceConfirm,
    endGaugeUpkeepNew,
    getGaugeEngineerByGaugeCode,
    getGaugeAcceptByGaugeCode,
    getResumeByGaugeCode,
    gaugeSpotCheck,
    gaugeAccept
  } from '@/api/gauge'
  import { allUpkeep } from '@/api/serviceItem'
  import { mapGetters } from 'vuex'
  import Printer from '@/components/Printer'
  export default {
    components: { Printer },
    props: {
      row: { type: Object, required: true }
    },
    data() {
      return {
        data: {},
        maintItem: [],
        continuedData: {
          lifeUpperLimit: 0,
          continueUseCount: ''
        },
        maintData: { contentIds: '' },
        continuedDialogVisible: false,
        selectData: {},
        acceptDialogVisible: false,
        acceptData: {
          date: ''
        },
        usageData: { useCount: '' },
        usageDialogVisible: false,
        //结束保养
        endUpkeepDialogVisible: false,
        //结束维修
        maintDialogVisible: false,
        //确认维修
        confirmDialogVisible: false,
        result: '',
        //保养
        upkeepData: { ids: '' },
        upkeepList: [],
        //记录
        showGaugeRecord: false,
        recordQueryData: {
          gaugeCode: ''
        },
        recordTotal: 0,
        recordData: [],
        recordTableColumns: [],
        dialogTitle: '',
        pageConfig: {
          pageIndex: 1,
          pageSize: 10
        },
        recordUpload: false,
        //履历表
        resumeDialogVisible: false,
        resumeData: {},
        //上传文件
        fileDetailsEntity: {},
        fileList: [],
        fileName: '',
        butDis: true,
        printType: 'resume',
        recordType: null
      }
    },
    computed: {
      ...mapGetters({
        token: 'user/accessToken'
      }),
      printData() {
        return {
          gaugeCode: this.row.gaugeCode,
          gaugeName: this.row.gaugeName,
          gaugeTypeDesc: this.row.gaugeTypeDesc,
          creationDate: this.row.creationDate,
          serialNumberUpperLimit: this.row.serialNumberUpperLimit,
          yieldFloor: this.row.yieldFloor,
          acceptUserName: this.row.acceptUserName,
          acceptTime: this.row.acceptTime,
          useCount: this.row.useCount,
          lastMaintainCount: this.row.lastMaintainCount,
          estimateMaintainCount: this.row.estimateMaintainCount,
          maintainCycle: this.row.maintainCycle,
          cavity: this.row.cavity,
          machineName: this.row.machineName,
          procedureName: this.row.procedureName,
          maintenanceWarningThreshold: this.row.maintenanceWarningThreshold,
          lifeUpperLimit: this.row.lifeUpperLimit
        }
      }
      // uploadParam(i) {
      //   return { fileType: '首检报工' }
      // }
    },
    methods: {
      curdQuery() {
        this.$emit('curdQuery')
      },
      handleCommand(e) {
        this.reset()
        if (e.type == 1) {
          this.startUpkeep(e.row)
        }
        if (e.type == 2) {
          this.endUpkeep(e.row)
        }
        if (e.type == 3) {
          this.startMaintenance(e.row)
        }
        if (e.type == 4) {
          gaugeMaintenanceItems().then((res) => {
            this.maintItem = res.data
          })
          this.endMaintenance(e.row)
        }
        if (e.type == 5) {
          this.discard(e.row)
        }
        if (e.type == 6) {
          this.continued(e.row)
        }
        if (e.type == 7) {
          this.gaugeRecord(1, e.row)
        }
        if (e.type == 8) {
          this.gaugeRecord(2, e.row)
        }
        if (e.type == 9) {
          this.acceptDialogVisible = true
          this.acceptData.date = formatTimeToStr(
            new Date(),
            'yyyy-MM-dd hh:mm:ss'
          )
        }
        if (e.type == 10) {
          this.confirmDialogVisible = true
        }
        // 工程试做单
        if (e.type == 11) {
          this.gaugeRecord(5, e.row)
        }
        // 治具验收记录
        if (e.type == 12) {
          this.gaugeRecord(3, e.row)
        }
        // 点检记录
        if (e.type == 13) {
          this.gaugeRecord(4, e.row)
        }
        // 履历表
        if (e.type == 14) {
          this.resumeFun()
        }
      },
      beforeHandleCommand(i) {
        return {
          type: i,
          row: this.row
        }
      },
      disabledFun(i) {
        let type = true
        let row = this.row
        if (i === 1) {
          if (
            row.status === 1 &&
            (row.gaugeStatus === 1 || row.gaugeStatus === 4)
          ) {
            type = false
          }
        }
        if (i === 2) {
          if (row.status === 1 && row.gaugeStatus === 2) {
            type = false
          }
        }
        if (i === 3) {
          if (
            row.status === 1 &&
            (row.gaugeStatus === 1 || row.gaugeStatus === 5)
          ) {
            type = false
          }
        }
        if (i === 4) {
          if (row.status === 1 && row.gaugeStatus === 6) {
            type = false
          }
        }
        if (i === 5) {
          if (
            row.gaugeStatus === 2 ||
            row.gaugeStatus === 6 ||
            row.gaugeStatus === 7
          ) {
            type = true
          } else {
            type = false
          }
        }
        if (i === 6) {
          if (row.gaugeStatus === 7) {
            type = false
          }
        }
        if (i === 9) {
          if (row.status == 1 && !row.acceptTime) {
            type = false
          }
        }
        return type
      },
      // 保养
      startUpkeep(row) {
        let params = {
          gaugeCode: row.gaugeCode
        }
        addGaugeUpkeep(params).then(() => {
          this.$message.success('保养成功')
          this.curdQuery()
        })
      },
      // 结束保养
      endUpkeep() {
        this.endUpkeepDialogVisible = true
        allUpkeep().then((res) => {
          console.log(res)
          this.upkeepList = res.data
        })
      },
      onEndUpkeepSubmit() {
        if (this.upkeepData.ids.length == 0) {
          return this.$message.error('请选择保养项')
        }
        this.endUpkeepDialogVisible = false
        let params = {
          gaugeCode: this.row.gaugeCode,
          upkeepItems: this.upkeepData.ids
        }
        endGaugeUpkeepNew(params).then(() => {
          this.$message.success('结束保养成功')
          this.curdQuery()
        })
      },
      startMaintenance(row) {
        this.$confirm('请确认该治具是否进行维修？', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        })
          .then(() => {
            console.log(row)
            let data = {
              gaugeCode: row.gaugeCode
            }
            addGaugeMaintenance(data).then(() => {
              this.$message.success('维修成功')
              this.curdQuery()
            })
          })
          .catch(() => {})
      },
      //结束维修
      endMaintenance() {
        this.maintDialogVisible = true
      },

      onMaintSubmit() {
        if (this.maintData.contentIds.length == 0) {
          return this.$message.error('请选择维修项')
        }
        let data = {
          contentIds: this.maintData.contentIds,
          gaugeCode: this.row.gaugeCode,
          gaugeName: this.row.gaugeName,
          fileDetailsEntity: this.fileDetailsEntity
        }
        endGaugeMaintenance(data).then((res) => {
          this.$message.success('结束维修成功')
          this.curdQuery()
          this.maintData.contentIds = []
          this.fileDetailsEntity = {}
          this.fileList = []
          this.fileName = ''
          this.maintDialogVisible = false
        })
      },
      //确认维修
      onConfirmSubmit() {
        if (!this.result) {
          return this.$message.error('请选择维修结果')
        }
        if (Object.keys(this.fileDetailsEntity).length === 0) {
          return this.$message.error('请上传首件报告')
        }
        let data = {
          gaugeCode: this.row.gaugeCode,
          result: this.result,
          fileDetailsEntity: this.fileDetailsEntity
        }
        maintenanceConfirm(data).then((res) => {
          this.$message.success('维修确认成功')
          this.curdQuery()
          this.fileDetailsEntity = {}
          this.fileList = []
          this.fileName = ''
          this.confirmDialogVisible = false
          this.result = ''
        })
      },
      discard(row) {
        this.$confirm('请确认该治具是否报废？', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        })
          .then(() => {
            let data = {
              gaugeCode: row.gaugeCode
            }
            addGaugeScrap(data).then(() => {
              this.$message.success('报废成功')
              this.curdQuery()
            })
          })
          .catch(() => {})
      },
      continued(row) {
        this.continuedData.lifeUpperLimit = row.lifeUpperLimit
        this.selectData = row
        this.continuedDialogVisible = true
      },
      onContinuedSubmit() {
        if (!this.continuedData.continueUseCount) {
          return this.$message.error('请输入续用次数')
        }
        let data = {
          continueUseCount: this.continuedData.continueUseCount,
          gaugeCode: this.selectData.gaugeCode
        }
        addGaugeContinuedUse(data).then((res) => {
          this.continuedData.continueUseCount = ''
          this.$message.success('续用成功')
          this.curdQuery()
          this.continuedDialogVisible = false
        })
      },
      //验收
      onAcceptSubmit() {
        let data = {
          gaugeCode: this.row.gaugeCode,
          gaugeName: this.row.gaugeName,
          acceptTime: this.acceptData.date,
          fileDetailsEntity: this.fileDetailsEntity
        }
        gaugeAccept(data).then((res) => {
          this.$message.success('验收成功')
          this.curdQuery()
          this.acceptDialogVisible = false
          this.fileDetailsEntity = {}
          this.fileList = []
          this.fileName = ''
          this.acceptData.date = ''
        })
      },
      //记录
      gaugeRecord(i, row) {
        this.showGaugeRecord = true
        this.recordType = i
        this.recordUpload = false
        this.recordQueryData.gaugeCode = row.gaugeCode
        if (i == 1) {
          this.dialogTitle = '保养记录'
          this.recordTableColumns = [
            { label: '序号', type: 'index' },
            { label: '保养内容', prop: 'upkeepContent' },
            { label: '使用次数', prop: 'useCount' },
            { label: '保养开始时间', prop: 'startTime' },
            { label: '保养结束时间', prop: 'endTime' },
            { label: '保养人', prop: 'createUserName' }
          ]
          this.recordQuery()
        }
        if (i == 2) {
          this.dialogTitle = '维修记录'
          this.recordTableColumns = [
            { label: '序号', type: 'index' },
            { label: '治具名称', prop: 'gaugeName' },
            { label: '治具编码', prop: 'gaugeCode' },
            { label: '维修内容', prop: 'content' },
            { label: '委托申请单', prop: 'entrustFileUrl', type: 'button' },
            { label: '维修结果', prop: 'result', enumType: 'OK_NG' },
            {
              label: '首检报告',
              prop: 'firstInspectionFileUrl',
              type: 'button'
            },
            { label: '维修时间', prop: 'createTime' },
            { label: '维修人员', prop: 'createUserName' }
          ]
          this.maintQuery()
        }
        if (i == 3) {
          this.dialogTitle = '治具验收记录'
          this.recordTableColumns = [
            { label: '序号', type: 'index' },
            { label: '验收时间', prop: 'acceptTime' },
            { label: '验收记录表', prop: 'acceptFileAddress', type: 'button' },
            { label: '操作时间', prop: 'createTime' },
            { label: '操作人', prop: 'createUserName' }
          ]
          this.acceptFun()
        }
        if (i == 4) {
          this.dialogTitle = '点检记录'
          this.recordTableColumns = [
            { label: '序号', type: 'index' },
            { label: '点检类别', prop: 'spotCheckType', enumType: 'SPOT_TYPE' },
            { label: '点检结果', prop: 'spotCheckResult', enumType: 'OK_NG' },
            { label: '点检异常内容', prop: 'reason', width: 150 },
            { label: '点检时间', prop: 'createTime' },
            { label: '点检人员', prop: 'createUserName' }
          ]
          this.spotFun()
        }
        if (i == 5) {
          this.recordUpload = true
          this.dialogTitle = '工程试做记录'
          this.recordTableColumns = [
            { label: '序号', type: 'index' },
            { label: '试做记录', prop: 'engineerFileAddress', type: 'button' },
            { label: '操作时间', prop: 'createTime' },
            { label: '操作人', prop: 'createUserName' }
          ]
          this.engineer()
        }
      },
      //维修记录
      maintQuery() {
        let params = {
          gaugeCode: this.recordQueryData.gaugeCode,
          pageSize: this.pageConfig.pageSize,
          pageIndex: this.pageConfig.pageIndex
        }
        maintenanceRecordPageQuery(params).then((res) => {
          this.recordData = res.data.data
          this.recordTotal = res.data.total
          this.pageConfig.pageIndex = res.data.pageIndex
          this.pageConfig.pageSize = res.data.pageSize
        })
      },
      //保养记录
      recordQuery() {
        let params = {
          gaugeCode: this.recordQueryData.gaugeCode,
          pageSize: this.pageConfig.pageSize,
          pageIndex: this.pageConfig.pageIndex
        }
        recordPageQuery(params).then((res) => {
          this.recordData = res.data.data
          this.recordTotal = res.data.total
          this.pageConfig.pageIndex = res.data.pageIndex
          this.pageConfig.pageSize = res.data.pageSize
        })
      },
      //工程试做记录
      engineer() {
        let params = {
          gaugeCode: this.recordQueryData.gaugeCode,
          pageSize: this.pageConfig.pageSize,
          pageIndex: this.pageConfig.pageIndex
        }
        getGaugeEngineerByGaugeCode(params).then((res) => {
          this.recordData = res.data.data
          this.recordTotal = res.data.total
          this.pageConfig.pageIndex = res.data.pageIndex
          this.pageConfig.pageSize = res.data.pageSize
          this.$refs.upload.clearFiles()
          this.fileName = ''
        })
      },
      //验收记录
      acceptFun() {
        let params = {
          gaugeCode: this.recordQueryData.gaugeCode,
          pageSize: this.pageConfig.pageSize,
          pageIndex: this.pageConfig.pageIndex
        }
        getGaugeAcceptByGaugeCode(params).then((res) => {
          this.recordData = res.data.data
          this.recordTotal = res.data.total
          this.pageConfig.pageIndex = res.data.pageIndex
          this.pageConfig.pageSize = res.data.pageSize
        })
      },
      //点检
      spotFun() {
        let params = {
          gaugeCode: this.recordQueryData.gaugeCode,
          pageSize: this.pageConfig.pageSize,
          pageIndex: this.pageConfig.pageIndex
        }
        gaugeSpotCheck(params).then((res) => {
          this.recordData = res.data.data
          this.recordTotal = res.data.total
          this.pageConfig.pageIndex = res.data.pageIndex
        })
      },
      recordClose() {
        this.recordQueryData.gaugeCode = ''
      },
      handlePageChange(pageIndex) {
        console.log(this.recordType)
        this.pageConfig.pageIndex = pageIndex
        if (this.recordType == 1) {
          this.recordQuery()
        }
        if (this.recordType == 2) {
          this.maintQuery()
        }
        if (this.recordType == 3) {
          this.acceptFun()
        }
        if (this.recordType == 4) {
          this.spotFun()
        }
        if (this.recordType == 5) {
          this.engineer()
        }
      },
      handlePageSizeChange(pageSize) {
        console.log(pageSize)
        this.pageConfig.pageSize = pageSize
        if (this.recordType == 1) {
          this.recordQuery()
        }
        if (this.recordType == 2) {
          this.maintQuery()
        }
        if (this.recordType == 3) {
          this.acceptFun()
        }
        if (this.recordType == 4) {
          this.spotFun()
        }
        if (this.recordType == 5) {
          this.engineer()
        }
      },
      //履历
      resumeFun() {
        this.resumeDialogVisible = true
        let data = {
          gaugeCode: this.row.gaugeCode
        }
        getResumeByGaugeCode(data).then((res) => {
          console.log(res)
          this.resumeData = res.data
        })
      },
      //上传
      handleBeforeUpload(file) {
        console.log(file)
        // let isExcel =
        //   file.type === 'application/vnd.ms-excel' ||
        //   file.type ===
        //     'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        // if (!isExcel) {
        //   this.$baseMessage('只能导入Excel文件', 'error')
        //   return false
        // }
        let isLt100M = file.size / 1024 / 1024 < 100
        if (!isLt100M) {
          this.$baseMessage('不能超过100M', 'error')
          return false
        }
      },
      handleSuccess(response, file) {
        if (response.success) {
          console.log('response', response)
          this.fileDetailsEntity = response.data
          this.$refs.upload.clearFiles()
          this.$baseMessage('上传成功', 'success')
          if (this.recordUpload) {
            this.engineer()
          }
        } else {
          this.fileDetailsEntity = {}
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
      },
      openUrl(url) {
        window.open(url, 'blank')
      },
      reset() {
        this.acceptData.date = formatTimeToStr(
          new Date(),
          'yyyy-MM-dd hh:mm:ss'
        )
        this.fileDetailsEntity = {}
        this.fileList = []
        this.fileName = ''
        this.result = ''
        this.maintData.contentIds = []
        this.upkeepData.ids = []
        this.continuedData = {
          lifeUpperLimit: 0,
          continueUseCount: ''
        }
      },
      cancel(i) {
        if (i == 1) {
          this.maintDialogVisible = false
        }
        if (i == 2) {
          this.confirmDialogVisible = false
        }
        if (i == 3) {
          this.acceptDialogVisible = false
        }
        // this.reset()
        // this.fileDetailsEntity = {}
        // this.fileList = []
        // this.fileName = ''
        // this.result = ''
        // this.maintData.contentIds = []
        // this.upkeepData.ids = []
        // this.continuedData = {
        //   lifeUpperLimit: 0,
        //   continueUseCount: ''
        // }
      }
    }
  }
</script>
<style lang="scss" scoped>
  .resum_box {
    width: 100%;
    font-size: 14px;
    p {
      display: flex;
      justify-content: space-between;
    }
  }
</style>
