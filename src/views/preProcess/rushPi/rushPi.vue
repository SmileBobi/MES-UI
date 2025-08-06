<template>
  <div class="common-container">
    <custom-form
      ref="weldForm"
      label-width="120px"
      :form-config="ospFormConfig"
      :rules="piRules"
      :model="piFormData"
      label-position="right"
      footer-align="center"
    >
      <template slot="orderId" slot-scope="scope">
        <input-search
          v-model="piFormData.orderId"
          :tableColumns="tableColumns"
          :query-form-data="queryFormData"
          :query-form-config="queryFormConfig"
          :query-function="searchFunction"
          v-bind="scope"
          :status="1"
          v-on="$listeners"
          @inputSearchChange="searchChange"
          dialogTitle="订单数据"
          placeholder="搜索"
        ></input-search>
      </template>
      <template #createUser>
        <el-input v-model="username" disabled />
      </template>
      <template #equipmentId>
        <el-input
          v-model="piFormData.equipmentId"
          @change="equipmentIdChange()"
          placeholder="请扫码"
          :disabled="startReport"
        />
      </template>
      <template #gaugeCode>
        <filter-select
          v-model="piFormData.gaugeCode"
          :options="gaugeCodeList"
          option-label="gaugeCode"
          option-value="gaugeCode"
          :disabled="startReport"
        ></filter-select>
      </template>
      <template #materialLabel>
        <el-input
          :disabled="startReport"
          v-model="piFormData.materialLabel"
          @change="materialLabelChange(piFormData.materialLabel)"
          placeholder="请扫码"
        />
      </template>

      <template #footer>
        <el-button :disabled="startReport" @click="beginReport">
          开始报工
        </el-button>

        <el-button @click="replace()" :disabled="!startReport">
          更换标签
        </el-button>

        <el-button :disabled="!startReport" @click="onPrint()">
          打印标签
        </el-button>
        <el-button :disabled="!startReport" @click="stopReport">
          结束报工
        </el-button>
      </template>
    </custom-form>
    <!-- 打印 -->
    <el-dialog
      title="更换标签"
      :visible.sync="printDialogVisible"
      @close="printDialogVisible = false"
      width="40%"
    >
      <custom-form
        label-width="120px"
        :footer="false"
        :form-config="printDialogFormConfig"
        :model="printDialogFormData"
        :rules="printDialogRules"
        :column="1"
        ref="replace"
      ></custom-form>
      <span
        slot="footer"
        class="dialog-footer"
        style="display: flex; justify-content: flex-end"
      >
        <el-button @click="printDialogVisible = false">取 消</el-button>
        <FeedingPrinter
          ref="printer"
          :print-type="printType"
          :print-data="printData"
          :editPrintNumToDefalut="printNum"
          @before-print="labelPrintFun"
          @fatherMethod="fatherMethod"
          :totalNum="Number(printDialogFormData.totalNum)"
          :singleNum="Number(printDialogFormData.singleNum)"
          :formData="piFormData"
        />
      </span>
    </el-dialog>
    <!-- 更换标签 -->
    <el-dialog
      title="更换标签"
      :visible.sync="dialogVisibleBatch"
      @close="dialogVisibleBatch = false"
      width="40%"
    >
      <custom-form
        label-width="120px"
        :footer="false"
        :form-config="replaceFormConfig"
        :model="replaceFormData"
        :rules="replaceRules"
        :column="1"
        ref="replace"
      >
        <template #replaceLabel>
          <el-input
            v-model="replaceFormData.replaceLabel"
            @change="labelChange()"
            placeholder="请扫码"
          />
        </template>
      </custom-form>
      <span
        slot="footer"
        class="dialog-footer"
        style="display: flex; justify-content: flex-end"
      >
        <el-button @click="dialogVisibleBatch = false">取 消</el-button>
        <el-button @click="onEditBatch()" type="primary">确 认</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/productOrder'
  import { mapGetters } from 'vuex'
  import { getListByMaterialCode } from '@/api/preProcess/materialMould'
  import { getOutInfoByMachineId } from '@/api/equipment'
  import FilterSelect from '@/components/FilterSelect'
  import FeedingPrinter from '@/components/Printer/stickFilmPrinter'
  import dayjs from 'dayjs'
  import {
    getTurnoverLabelCount,
    getAllOrderId,
    getByMaterialCodeAndRawMaterialCode,
    labelPrint,
    getTurnoverLabel,
    getTurnoverLabelLimit
  } from '@/api/preProcess/rushPi'

  export default {
    components: { FilterSelect, FeedingPrinter },
    computed: {
      ...mapGetters({
        username: 'user/username'
      }),
      ospFormConfig() {
        return [
          { itemType: 'title', value: '冲Pi膜' },
          {
            label: '订单编号',
            hasSlot: true,
            prop: 'orderId',
            placeholder: '订单编号',
            disabled: this.startReport
          },
          {
            label: '料号',
            itemType: 'input',
            prop: 'materialCode',
            placeholder: '料号',
            disabled: true
          },
          {
            label: '操作人员',
            itemType: 'input',
            prop: 'createUser',
            hasSlot: true
          },
          {
            label: '设备编号',
            itemType: 'input',
            prop: 'equipmentId',
            placeholder: '请扫码',
            hasSlot: true
          },
          {
            label: '产线名称',
            itemType: 'input',
            prop: 'productionLine',
            disabled: true
          },
          {
            label: '模具编号',
            itemType: 'select',
            prop: 'gaugeCode',
            hasSlot: true
          },

          {
            label: 'Pi膜类别',
            itemType: 'select',
            prop: 'piType',
            enum: 'PI_LABEL_TYPE',
            disabled: this.startReport
          },
          {
            label: '原料标签',
            itemType: 'input',
            prop: 'materialLabel',
            placeholder: '请扫码',
            hasSlot: true
          },
          {
            label: '原料料号',
            itemType: 'input',
            prop: 'rawMaterialCode',
            disabled: true
          },
          {
            label: '原料批次',
            itemType: 'input',
            prop: 'rawMaterialBatch',
            disabled: true
          },
          {
            label: '原料数量',
            itemType: 'input',
            prop: 'rawMaterialNumber',
            disabled: true
          },
          {
            label: '预计生产数量',
            itemType: 'input',
            prop: 'expectNum',
            disabled: true
          },
          {
            label: '计划数量',
            itemType: 'input',
            prop: 'turnoverQuantity',
            disabled: true
          },
          {
            label: '已报工数量',
            itemType: 'input',
            prop: 'usedNumber',
            disabled: true
          }
        ]
      },
      printType() {
        return 'pi'
      },
      replaceFormConfig() {
        return [
          {
            label: '当前标签',
            itemType: 'input',
            prop: 'currentLabel',
            disabled: true
          },
          {
            label: '替换标签',
            itemType: 'input',
            prop: 'replaceLabel',
            placeholder: '请扫码',
            hasSlot: true
          }
        ]
      },
      printData() {
        return {
          orderId: this.labelPrintData.orderId,
          materialCode: this.labelPrintData.materialCode,
          turnoverQuantity: this.labelPrintData.turnoverQuantity,
          datestr: this.labelPrintData.datestr,
          batchNumber: this.labelPrintData.batchNumber,
          printTitle: this.labelPrintData.printTitle,
          piTypeDesc: this.labelPrintData.piTypeDesc
        }
      }
    },
    data() {
      return {
        isClick: false,
        printNum: 1,
        printTitle: '冲Pi',
        gaugeCodeList: [],
        lastScanStr: undefined,
        piFormData: {
          orderId: '',
          equipmentId: '',
          materialCode: '',
          productionLine: '',
          gaugeCode: '',
          piType: '',
          materialLabel: '',
          rawMaterialCode: '',
          rawMaterialBatch: '',
          rawMaterialNumber: '',
          expectNum: '',
          turnoverQuantity: '',
          usedNumber: '',
          serialNumber: ''
        },
        queryFormData: {
          orderId: '',
          status: 1,
          closeStatus: 3,
          machineTypeName: '',
          materialCode: ''
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'orderId', placeholder: '单据编号' },
          {
            itemType: 'select',
            prop: 'status',
            placeholder: '单据状态',
            enum: 'REVIEW_STATUS',
            disabled: true
          },
          {
            itemType: 'select',
            prop: 'closeStatus',
            placeholder: '结案状态',
            enum: 'CLOSE_STATUS',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'machineTypeName',
            placeholder: '机种名称'
          },
          { itemType: 'input', prop: 'materialCode', placeholder: '物料编号' }
        ],
        searchFunction: pageQuery,
        successReportId: '',
        piRules: {
          orderId: [
            { required: true, message: '订单不能为空', trigger: 'change' }
          ],
          equipmentId: [
            { required: true, message: '设备编号不能为空', trigger: 'change' }
          ],
          gaugeCode: [
            { required: true, message: '模具编号不能为空', trigger: 'change' }
          ],
          piType: [
            { required: true, message: 'Pi膜类别不能为空', trigger: 'change' }
          ],
          productionLine: [
            { required: true, message: '产线名称不能为空', trigger: 'change' }
          ],
          materialLabel: [
            {
              required: true,
              message: '原料标签不能为空',
              trigger: 'change'
            }
          ],
          rawMaterialCode: [
            {
              required: true,
              message: '原料料号不能为空',
              trigger: 'change'
            }
          ]
        },
        tableColumns: [
          { label: '单据编号', prop: 'orderId', width: 80 },
          { label: '母订单编号', prop: 'parentOrderId', width: 120 },
          { label: '凭证时间', prop: 'certificateTime' },
          {
            label: '单据状态',
            prop: 'status',
            enumType: 'REVIEW_STATUS',
            width: 80
          },
          {
            label: '结案状态',
            prop: 'closeStatus',
            enumType: 'CLOSE_STATUS',
            width: 80
          },
          { label: '物料编号', prop: 'materialCode' },
          { label: '工作中心名称', prop: 'workCenterName' },
          { label: '计划数', prop: 'plannedQuantity', width: 80 },
          { label: '机种名称', prop: 'machineTypeName' },
          // {label: '销售订单数量', prop: 'workCenterName'},
          { label: '单位', prop: 'unit', width: 60 },
          { label: '创建时间', prop: 'createTime', width: 80 },
          { label: '创建人', prop: 'createUser', width: 80 }
        ],
        startReport: false,
        replaceFormData: {
          currentLabel: '',
          replaceLabel: ''
        },
        replaceRules: {
          replaceLabel: [
            { required: true, message: '替换标签不能为空', trigger: 'change' }
          ]
        },
        dialogVisibleBatch: false,

        printDialogVisible: false,
        printDialogFormConfig: [
          {
            itemType: 'input',
            prop: 'totalNum',
            placeholder: '生产数量',
            label: '生产数量'
          },
          {
            itemType: 'input',
            prop: 'singleNum',
            placeholder: '标准周转数量',
            label: '标准周转数量'
          },
          {
            itemType: 'select',
            prop: 'crossOrder',
            label: '是否允许跨订单',
            enum: 'CROSS_ORDER'
          }
        ],
        printDialogFormData: {
          totalNum: '',
          singleNum: '',
          crossOrder: '0'
        },
        printDialogRules: {
          totalNum: [
            { required: true, message: '生产数量不能为空', trigger: 'change' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value <= 0) {
                  callback(new Error('生产数量为大于0的整数，不可输入非数字'))
                } else {
                  callback()
                }
              }
            }
          ],
          singleNum: [
            {
              required: true,
              message: '标准周转数量不能为空',
              trigger: 'change'
            },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value <= 0) {
                  callback(
                    new Error('标准周转数量为大于0的整数，不可输入非数字')
                  )
                } else {
                  callback()
                }
              }
            }
          ],
          crossOrder: [
            {
              required: true,
              message: '是否允许跨订单不能为空',
              trigger: 'change'
            }
          ]
        },
        labelPrintData: {
          orderId: '',
          materialCode: '',
          turnoverQuantity: '',
          datestr: '',
          batchNumber: '',
          printTitle: '冲Pi膜',
          piTypeDesc: ''
        }
      }
    },

    methods: {
      materialLabelChange(label) {
        this.isClick = false
        this.piFormData.rawMaterialCode = ''
        this.piFormData.rawMaterialBatch = ''
        this.piFormData.rawMaterialNumber = ''
        let labelArr = label.split('#')
        if (labelArr.length < 4) {
          return this.$message.error('请扫描正确的原料标签')
        }
        let data = {
          materialCode: this.piFormData.materialCode,
          tcoMaterialCode: labelArr[0]
        }
        getByMaterialCodeAndRawMaterialCode(data).then((res) => {
          console.log(res, '原料')
          if (!res.data) {
            return this.$message.error('该原料不属于该成品Cu原料')
          }
          this.piFormData.rawMaterialCode = labelArr[0]
          this.piFormData.rawMaterialBatch = labelArr[1]
          this.piFormData.rawMaterialNumber = labelArr[2]
          this.countFun(
            labelArr[2],
            labelArr[3],
            res.data.dosage,
            res.data.company
          )
        })
      },
      countFun(num, unit, dosage, company) {
        if (!this.visibleUnit(unit, company)) {
          return this.$message.error('单位不匹配')
        }
        if (unit.toLowerCase() === company.toLowerCase()) {
          this.piFormData.expectNum = Math.floor(num / dosage)
        } else {
          if (unit.toLowerCase() === 'kg') {
            num = num * 1000
          }
          if (company.toLowerCase() === 'kg') {
            dosage = dosage * 1000
          }
          if (unit.toLowerCase() === 'm') {
            num = num * 1000
          }
          if (unit.toLowerCase() === 'km') {
            num = num * 1000000
          }
          if (company.toLowerCase() === 'm') {
            num = num * 1000
          }
          if (company.toLowerCase() === 'km') {
            dosage = dosage * 1000000
          }
          this.piFormData.expectNum = Math.floor(num / dosage)
        }
        this.isClick = true
        return true
      },
      visibleUnit(unit, company) {
        let bool = false

        if (
          (unit.toLowerCase() == 'g' || unit.toLowerCase() == 'kg') &&
          (company.toLowerCase() == 'g' || company.toLowerCase() == 'kg')
        ) {
          bool = true
        }
        if (
          (unit.toLowerCase() == 'm' ||
            unit.toLowerCase() == 'mm' ||
            unit.toLowerCase() == 'km') &&
          (company.toLowerCase() == 'm' ||
            company.toLowerCase() == 'mm' ||
            company.toLowerCase() == 'km')
        ) {
          bool = true
        }

        return bool
      },
      labelChange() {
        let labelArr = this.replaceFormData.replaceLabel.split('#')
        if (labelArr.length < 4) {
          this.replaceFormData.replaceLabel = ''
          return this.$message.error('请扫描正确的原料标签')
        }
      },

      replace() {
        this.dialogVisibleBatch = true
        this.replaceFormData.currentLabel = this.piFormData.materialLabel
        this.replaceFormData.replaceLabel = ''
      },
      stopReport() {
        this.$confirm('确定结束报工吗？', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        })
          .then(() => {
            this.startReport = false
          })
          .catch(() => {})
      },
      beginReport() {
        this.$refs['weldForm'].validate((valid) => {
          if (valid) {
            this.startReport = true
          } else {
            return false
          }
        })
      },

      resetData() {
        this.$refs.weldForm.$refs.customForm.resetFields()
        this.lastScanStr = undefined
        this.reporting = false
      },
      searchChange(data) {
        this.piFormData.orderId = data.orderId
        this.piFormData.materialCode = data.materialCode
        this.piFormData.planQuantity = data.plannedQuantity
        this.initMaterialCode(data.materialCode)
        this.initTurnoverLabelCount(data.orderId)
        this.initAllOrderId(data.orderId)
      },
      initTurnoverLabelCount(id) {
        let data = {
          orderId: id
        }
        getTurnoverLabelCount(data).then((res) => {
          console.log(res)
          this.piFormData.usedNumber = res.data
        })
      },
      initAllOrderId(orderId) {
        let data = {
          orderId: orderId
        }
        getAllOrderId(data).then((res) => {
          console.log(res)
          this.piFormData.turnoverQuantity = res.data[0].plannedQuantity
        })
      },
      initMaterialCode(code) {
        let data = {
          materialCode: code,
          gaugeCode: ''
        }
        getListByMaterialCode(data).then((res) => {
          console.log(res)
          this.gaugeCodeList = res.data
        })
      },
      equipmentIdChange() {
        this.piFormData.productionLine = ''

        let data = {
          equipmentId: this.piFormData.equipmentId
        }
        getOutInfoByMachineId(data).then((res) => {
          if (res.data.productionLineName) {
            this.piFormData.productionLine = res.data.productionLineName
          } else {
            this.$message.error('该设备号未找到相关信息')
          }
        })
      },
      onEditBatch() {
        this.$refs['replace'].validate((valid) => {
          if (valid) {
            let currentLabelArr = this.replaceFormData.currentLabel.split('#')
            let replaceLabelArr = this.replaceFormData.replaceLabel.split('#')
            if (currentLabelArr[1] !== replaceLabelArr[1]) {
              let data = {
                orderId: this.piFormData.orderId,
                rawMaterialBatch: currentLabelArr[1],
                num: 1
              }
              getTurnoverLabelLimit(data).then((res) => {
                if (res.data.length > 0) {
                  let obj = {
                    materialCode: this.piFormData.materialCode,
                    tcoMaterialCode: replaceLabelArr[0]
                  }
                  getByMaterialCodeAndRawMaterialCode(obj).then((res) => {
                    if (!res.data) {
                      return this.$message.error('该原料不属于该成品Cu原料')
                    } else {
                      if (
                        !this.visibleUnit(replaceLabelArr[3], res.data.company)
                      ) {
                        return this.$message.error('单位不匹配')
                      }
                      this.$message.success('更换成功')
                      this.dialogVisibleBatch = false
                      this.piFormData.materialLabel =
                        this.replaceFormData.replaceLabel
                      this.replaceFormData.replaceLabel = ''
                      this.materialLabelChange(this.piFormData.materialLabel)
                    }
                  })
                } else {
                  return this.$message.error(
                    '更换前后原料批次不一致，请先打印周转标签'
                  )
                }
              })
            } else {
              let obj = {
                materialCode: this.piFormData.materialCode,
                tcoMaterialCode: replaceLabelArr[0]
              }
              getByMaterialCodeAndRawMaterialCode(obj).then((res) => {
                console.log(res, '原料')

                if (!res.data) {
                  return this.$message.error('该原料不属于该成品Cu原料')
                } else {
                  if (!this.visibleUnit(replaceLabelArr[3], res.data.company)) {
                    return this.$message.error('单位不匹配')
                  }
                  this.$message.success('更换成功')
                  this.dialogVisibleBatch = false
                  this.piFormData.materialLabel =
                    this.replaceFormData.replaceLabel
                  this.replaceFormData.replaceLabel = ''
                  this.materialLabelChange(this.piFormData.materialLabel)
                }
              })
            }
          } else {
            return false
          }
        })
      },
      onPrint() {
        this.printDialogVisible = true
        let data = {
          orderId: this.piFormData.orderId
        }
        getTurnoverLabel(data).then((res) => {
          if (res.data == '') {
            this.piFormData.serialNumber = '0'
          } else {
            this.piFormData.serialNumber = res.data
          }
          this.labelPrintData.orderId = this.piFormData.orderId
          this.labelPrintData.materialCode = this.piFormData.materialCode
          this.labelPrintData.batchNumber = this.piFormData.rawMaterialBatch

          this.labelPrintData.datestr = dayjs().format('YYYY-MM-DD')
          this.labelPrintData.piTypeDesc =
            this.piFormData.piType == 'A' ? '正膜' : '反膜'
          console.log(res)
        })
      },
      fatherMethod() {
        let printNum = Math.ceil(
          Number(this.printDialogFormData.totalNum) /
            Number(this.printDialogFormData.singleNum)
        )
        this.$refs.printer.printNum = printNum
      },
      labelPrintFun() {
        let printNum = Math.ceil(
          Number(this.printDialogFormData.totalNum) /
            Number(this.printDialogFormData.singleNum)
        )

        for (let i = 0; i < printNum; i++) {
          this.piFormData.serialNumber =
            Number(this.piFormData.serialNumber) + 1
          let num = JSON.parse(
            JSON.stringify(this.printDialogFormData.singleNum)
          )
          if (
            i == printNum - 1 &&
            Number(this.printDialogFormData.totalNum) %
              Number(this.printDialogFormData.singleNum) !==
              0
          ) {
            num =
              Number(this.printDialogFormData.totalNum) %
              Number(this.printDialogFormData.singleNum)
          }
          let params = {
            gaugeCode: this.piFormData.gaugeCode,
            materialCode: this.piFormData.materialCode,
            materialLabel: this.piFormData.materialLabel,
            productionLine: this.piFormData.productionLine,
            rawMaterialCode: this.piFormData.rawMaterialCode,
            rawMaterialNumber: this.piFormData.rawMaterialNumber,
            rawMaterialBatch: this.piFormData.rawMaterialBatch,
            orderId: this.piFormData.orderId,
            deviceCode: this.piFormData.equipmentId,
            piType: this.piFormData.piType == 'A' ? '正模' : '反膜',
            turnoverQuantity: num,
            crossOrder: this.printDialogFormData.crossOrder,
            turnoverLabel:
              this.piFormData.orderId +
              '/' +
              this.piFormData.materialCode +
              '/' +
              num +
              '/' +
              this.piFormData.piType +
              '/' +
              this.piFormData.rawMaterialBatch +
              '/' +
              (Number(this.piFormData.serialNumber) < 10
                ? '00' + this.piFormData.serialNumber
                : Number(this.piFormData.serialNumber) < 100
                ? '0' + this.piFormData.serialNumber
                : this.piFormData.serialNumber)
          }
          labelPrint(params).then((res) => {
            this.materialLabelChange(this.piFormData.materialLabel)
            this.initTurnoverLabelCount(this.piFormData.orderId)
          })
        }
      },
      emptyCode() {
        this.piFormData.abrasivesCode = ''
        this.lastScanStr = undefined
      }
    }
  }
</script>

<style scoped></style>
