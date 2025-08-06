<template>
  <div class="common-container">
    <custom-form
      ref="weldForm"
      label-width="120px"
      :form-config="stickFilmFormConfig"
      :rules="stickFilmRules"
      :model="stickFilmFormData"
      label-position="right"
      footer-align="center"
    >
      <template slot="orderId" slot-scope="scope">
        <input-search
          v-model="stickFilmFormData.orderId"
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
          v-model="stickFilmFormData.equipmentId"
          @change="equipmentIdChange()"
          placeholder="请扫码"
          :disabled="startReport"
        />
      </template>

      <template #cuLabel>
        <el-input
          v-model="stickFilmFormData.cuLabel"
          @change="cuChange()"
          placeholder="请扫码"
          :disabled="startReport"
        />
      </template>
      <template #gaugeCode>
        <filter-select
          v-model="stickFilmFormData.gaugeCode"
          :options="gaugeCodeList"
          option-label="gaugeCode"
          option-value="gaugeCode"
          :disabled="startReport"
        ></filter-select>
      </template>
      <template #piPositiveLabel>
        <el-input
          v-model="stickFilmFormData.piPositiveLabel"
          @change="piLabelChange('A')"
          placeholder="请扫码"
          :disabled="startReport"
        />
      </template>
      <template #piNegativeLabel>
        <el-input
          v-model="stickFilmFormData.piNegativeLabel"
          @change="piLabelChange('B')"
          placeholder="请扫码"
          :disabled="startReport"
        />
      </template>
      <template #footer>
        <el-button :disabled="startReport" @click="beginReport">
          开始报工
        </el-button>
        <el-button :disabled="!startReport" @click="replace('print')">
          标签打印
        </el-button>
        <el-button :disabled="!startReport" @click="replace('cu')">
          更换Cu标签
        </el-button>
        <el-button :disabled="!startReport" @click="replace('pi')">
          更换Pi膜标签
        </el-button>
        <el-button :disabled="!startReport" @click="stopReport">
          结束报工
        </el-button>
      </template>
    </custom-form>
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisibleBatch"
      @close="dialogVisibleBatch = false"
      width="50%"
    >
      <custom-form
        label-width="120px"
        :footer="false"
        :form-config="replaceFormConfig"
        :model="replaceFormData"
        :rules="replaceRules"
        :column="dialogColumn"
      >
        <template #replaceCuLabel>
          <el-input
            v-model="replaceFormData.replaceCuLabel"
            @change="replaceCuchange()"
            placeholder="请扫码"
          />
        </template>
        <template #piLabelType>
          <el-select
            v-model="replaceFormData.piLabelType"
            placeholder="请选择"
            @change="piTypeChange()"
          >
            <el-option label="正膜" value="A"></el-option>
            <el-option label="反膜" value="B"></el-option>
          </el-select>
        </template>
        <template #replacePiLabel>
          <el-input
            v-model="replaceFormData.replacePiLabel"
            @change="replacePichange()"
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
        <FeedingPrinter
          ref="printer"
          :print-type="printType"
          :print-data="printData"
          :editPrintNumToDefalut="printNum"
          @before-print="stickFilmPrint"
          v-if="replaceType == 'print'"
        />
        <el-button
          @click="onEditBatch()"
          type="primary"
          v-else
          :disabled="isBut"
        >
          确 认
        </el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/productOrder'
  import { mapGetters } from 'vuex'
  import { getOutInfoByMachineId } from '@/api/equipment'
  import FilterSelect from '@/components/FilterSelect'
  import { getListByMaterialCode } from '@/api/preProcess/materialMould'
  import FeedingPrinter from '@/components/Printer/stickFilmPrinter'
  import {
    checkCu,
    checkPiPositive,
    labelPrint
  } from '@/api/preProcess/stickFilm'

  export default {
    components: { FilterSelect, FeedingPrinter },
    computed: {
      ...mapGetters({
        username: 'user/username'
      }),
      printType() {
        return 'stickFilm'
      },
      stickFilmFormConfig() {
        return [
          { itemType: 'title', value: '贴膜' },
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
            label: 'Cu周转标签',
            itemType: 'input',
            prop: 'cuLabel',
            placeholder: '请扫码',
            hasSlot: true
          },
          {
            label: 'Pi正膜标签',
            itemType: 'input',
            prop: 'piPositiveLabel',
            placeholder: '请扫码',
            hasSlot: true
          },
          {
            label: 'Pi反膜标签',
            itemType: 'input',
            prop: 'piNegativeLabel',
            placeholder: '请扫码',
            hasSlot: true
          },
          {
            label: 'Cu剩余数量',
            itemType: 'input',
            prop: 'cuSurplusQuantity',
            disabled: true
          },
          {
            label: '正膜剩余数量',
            itemType: 'input',
            prop: 'positiveSurplusQuantity',
            disabled: true
          },
          {
            label: '反膜剩余数量',
            itemType: 'input',
            prop: 'negativeSurplusQuantity',
            disabled: true
          },
          {
            label: '计划数量',
            itemType: 'input',
            prop: 'planQuantity',
            disabled: true
          },
          {
            label: '已报工数量',
            itemType: 'input',
            prop: 'reportQuantity',
            disabled: true
          }
        ]
      },
      replaceFormConfig() {
        if (this.replaceType === 'print') {
          return [
            {
              label: '生产数量',
              itemType: 'input',
              prop: 'productQuantity'
            },
            {
              label: '标准周转数量',
              itemType: 'input',
              prop: 'standardTurnoverQuantity'
            }
          ]
        } else if (this.replaceType === 'cu') {
          return [
            {
              label: '当前Cu标签',
              itemType: 'input',
              prop: 'currentCuLabel',
              disabled: true
            },
            {
              label: '当前剩余数量',
              itemType: 'input',
              prop: 'currentCuNum',
              disabled: true
            },
            {
              label: '替换标签',
              itemType: 'input',
              prop: 'replaceCuLabel',
              placeholder: '请扫码',
              hasSlot: true
            },
            {
              label: '剩余数量',
              itemType: 'input',
              prop: 'replaceCuNum',
              disabled: true
            }
          ]
        } else {
          return [
            {
              label: 'Pi膜类别',
              itemType: 'select',
              prop: 'piLabelType',
              placeholder: '请选择',
              hasSlot: true
            },
            {
              label: '当前Pi膜标签',
              itemType: 'input',
              prop: 'currentPiLabel',
              disabled: true
            },
            {
              label: '当前剩余数量',
              itemType: 'input',
              prop: 'currentPiNum',
              disabled: true
            },
            {
              label: '替换标签',
              itemType: 'input',
              prop: 'replacePiLabel',
              placeholder: '请扫码',
              hasSlot: true
            },
            {
              label: '剩余数量',
              itemType: 'input',
              prop: 'replacePiNum',
              disabled: true
            }
          ]
        }
      },
      printData() {
        return {}
      }
    },
    data() {
      return {
        isBut: true,
        printNum: 1,
        dialogColumn: 1,
        verifyRule: [],
        gaugeCodeList: [],
        lastScanStr: undefined,
        stickFilmFormData: {
          orderId: '',
          equipmentId: '',
          materialCode: '',
          productionLine: '',
          cuLabel: '',
          gaugeCode: '',
          cuSurplusQuantity: '',
          piPositiveLabel: '',
          piNegativeLabel: '',
          positiveSurplusQuantity: '',
          negativeSurplusQuantity: '',
          planQuantity: '',
          reportQuantity: ''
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
        stickFilmRules: {
          orderId: [
            { required: true, message: '订单不能为空', trigger: 'change' }
          ],
          equipmentId: [
            { required: true, message: '设备编号不能为空', trigger: 'change' }
          ],
          gaugeCode: [
            { required: true, message: '模具编号不能为空', trigger: 'change' }
          ],
          cuLabel: [
            { required: true, message: 'Cu周转标签不能为空', trigger: 'change' }
          ],
          piPositiveLabel: [
            { required: true, message: 'Pi正模标签不能为空', trigger: 'change' }
          ],
          piNegativeLabel: [
            { required: true, message: 'Pi反模标签不能为空', trigger: 'change' }
          ],
          cuSurplusQuantity: [
            { required: true, message: 'Cu剩余数量不能为空', trigger: 'change' }
          ],
          positiveSurplusQuantity: [
            {
              required: true,
              message: '正膜剩余数量不能为空',
              trigger: 'change'
            }
          ],
          negativeSurplusQuantity: [
            {
              required: true,
              message: '反膜剩余数量不能为空',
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
          { label: '单位', prop: 'unit', width: 60 },
          { label: '创建时间', prop: 'createTime', width: 80 },
          { label: '创建人', prop: 'createUser', width: 80 }
        ],
        startReport: false,
        replaceFormData: {
          productQuantity: '',
          standardTurnoverQuantity: '',
          currentCuLabel: '',
          currentCuNum: '',
          replaceCuLabel: '',
          replaceCuNum: '',
          piLabelType: '',
          currentPiLabel: '',
          currentPiNum: '',
          replacePiLabel: '',
          replacePiNum: ''
        },
        replaceRules: {
          productQuantity: [
            { required: true, message: '生产数量不能为空', trigger: 'change' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^(0+)|[^\d]+/
                let numRe = new RegExp(numReg)
                if (numRe.test(value)) {
                  callback(new Error('生产数量只能输入正整数'))
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ],
          standardTurnoverQuantity: [
            {
              required: true,
              message: '标准周转数量不能为空',
              trigger: 'change'
            },
            {
              validator: (rule, value, callback) => {
                let numReg = /^(0+)|[^\d]+/
                let numRe = new RegExp(numReg)
                if (numRe.test(value)) {
                  callback(new Error('标准周转数量只能输入正整数'))
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ],
          replaceCuLabel: [
            { required: true, message: '替换标签不能为空', trigger: 'change' }
          ],
          piLabelType: [
            { required: true, message: '类别不能为空', trigger: 'change' }
          ],
          replacePiLabel: [
            { required: true, message: '替换标签不能为空', trigger: 'change' }
          ]
        },
        dialogVisibleBatch: false,
        dialogTitle: '',
        replaceType: ''
      }
    },
    mounted() {},
    methods: {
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
        let data = {
          equipmentId: this.stickFilmFormData.equipmentId
        }
        getOutInfoByMachineId(data).then((res) => {
          if (res.data) {
            this.stickFilmFormData.productionLine = res.data.productionLineName
          } else {
            this.$message.erroe('该设备号未找到相关信息')
          }
        })
      },
      cuChange() {
        if (this.stickFilmFormData.cuLabel) {
          let data = {
            cuLabel: this.stickFilmFormData.cuLabel,
            materialCode: this.stickFilmFormData.materialCode,
            orderId: this.stickFilmFormData.orderId
          }
          checkCu(data).then((res) => {
            this.stickFilmFormData.cuSurplusQuantity = res.data
          })
        }
      },
      piLabelChange(type) {
        if (this.stickFilmFormData.piPositiveLabel) {
          let data = {
            materialCode: this.stickFilmFormData.materialCode,
            orderId: this.stickFilmFormData.orderId,
            piType: type
          }

          if (type == 'A') {
            data.piPositiveLabel = this.stickFilmFormData.piPositiveLabel
            checkPiPositive(data)
              .then((res) => {
                console.log(res)
                this.stickFilmFormData.positiveSurplusQuantity = res.data
              })
              .catch(() => {
                this.stickFilmFormData.positiveSurplusQuantity = ''
              })
          } else if (type == 'B') {
            data.piNegativeLabel = this.stickFilmFormData.piNegativeLabel
            checkPiPositive(data)
              .then((res) => {
                console.log(res)
                this.stickFilmFormData.negativeSurplusQuantity = res.data
              })
              .catch(() => {
                this.stickFilmFormData.negativeSurplusQuantity = ''
              })
          }
        }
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
        // this.startReport = !this.startReport
        this.$refs['weldForm'].validate((valid) => {
          if (valid) {
            this.startReport = !this.startReport
          } else {
            return false
          }
        })
      },

      async report() {
        let params = {}
        console.log('params', params)
        // await weldReport(params).then((res) => {
        //   this.$message.success('报工成功')
        // })
      },
      onLabelPrint() {
        this.printDialogVisible = true
      },
      resetData() {
        this.$refs.weldForm.$refs.customForm.resetFields()
        this.lastScanStr = undefined
        this.reporting = false
      },
      searchChange(data) {
        this.stickFilmFormData.orderId = data.orderId
        this.stickFilmFormData.materialCode = data.materialCode
        this.stickFilmFormData.planQuantity = data.plannedQuantity
        this.initMaterialCode(data.materialCode)
      },
      replace(type) {
        this.dialogVisibleBatch = true
        this.replaceType = type
        this.isBut = true
        this.dialogColumn = 2
        this.replaceFormData.replacePiLabel = ''
        this.replaceFormData.replaceCuLabel = ''
        this.replaceFormData.replaceCuNum = ''
        this.replaceFormData.replacePiNum = ''
        if (type === 'print') {
          this.dialogColumn = 1
          this.dialogTitle = '标签打印'
        } else if (type === 'cu') {
          this.dialogTitle = '更换Cu标签'
          this.replaceFormData.currentCuLabel = this.stickFilmFormData.cuLabel
          this.replaceFormData.currentCuNum =
            this.stickFilmFormData.cuSurplusQuantity
        } else {
          this.dialogTitle = '更换Pi膜标签'
        }
      },
      async stickFilmPrint(printDataList) {
        let data = {
          createUser: this.username,
          cuLabel: this.stickFilmFormData.cuLabel,
          cuSurplusQuantity: this.stickFilmFormData.cuSurplusQuantity,
          equipmentId: this.stickFilmFormData.equipmentId,
          gaugeCode: this.stickFilmFormData.gaugeCode,
          materialCode: this.stickFilmFormData.materialCode,
          negativeSurplusQuantity:
            this.stickFilmFormData.negativeSurplusQuantity,
          orderId: this.stickFilmFormData.orderId,
          piNegativeLabel: this.stickFilmFormData.piNegativeLabel,
          piPositiveLabel: this.stickFilmFormData.piPositiveLabel,
          planQuantity: this.stickFilmFormData.planQuantity,
          positiveSurplusQuantity:
            this.stickFilmFormData.positiveSurplusQuantity,
          productionLine: this.stickFilmFormData.productionLine,
          repostandardTurnoverQuantityrtQuantity:
            this.stickFilmFormData.standardTurnoverQuantity,
          productQuantity: Number(this.replaceFormData.productQuantity),
          standardTurnoverQuantity: Number(
            this.replaceFormData.standardTurnoverQuantity
          )
        }
        if (
          this.replaceFormData.productQuantity >
            this.stickFilmFormData.cuSurplusQuantity ||
          this.replaceFormData.productQuantity >
            this.stickFilmFormData.positiveSurplusQuantity ||
          this.replaceFormData.productQuantity >
            this.stickFilmFormData.negativeSurplusQuantity
        ) {
          return this.$message.error(
            '生产数量不得超过Cu剩余数量、正膜剩余数量、反膜剩余数量中最小数量'
          )
        }
        await labelPrint(data).then((res) => {
          this.stickFilmFormData.reportQuantity = res.data.reportCount
          this.stickFilmFormData.cuSurplusQuantity = res.data.cuSurplusQuantity
          this.stickFilmFormData.positiveSurplusQuantity =
            res.data.positiveSurplusQuantity
          this.stickFilmFormData.negativeSurplusQuantity =
            res.data.negativeSurplusQuantity

          for (let i = 0; i < res.data.list.length; i++) {
            let printData = _.cloneDeep(res.data.list[i])
            printData.printTitle = '贴膜'
            printDataList.push(printData)
          }
        })
      },
      replaceCuchange() {
        if (!this.replaceFormData.replaceCuLabel) {
          return
        }
        if (
          this.replaceFormData.currentPiLabel ==
          this.replaceFormData.replaceCuLabel
        ) {
          this.$message.error('新标签不能与当前标签相同')
          return
        }
        let data = {
          cuLabel: this.replaceFormData.replaceCuLabel,
          materialCode: this.stickFilmFormData.materialCode,
          orderId: this.stickFilmFormData.orderId
        }
        checkCu(data).then((res) => {
          this.replaceFormData.replaceCuNum = res.data
          this.isBut = false
        })
      },
      piTypeChange() {
        if (!this.replaceFormData.piLabelType) {
          return
        }
        this.replaceFormData.replacePiLabel = ''
        if (this.replaceFormData.piLabelType == 'A') {
          this.replaceFormData.currentPiLabel =
            this.stickFilmFormData.piPositiveLabel
          this.replaceFormData.currentPiNum =
            this.stickFilmFormData.positiveSurplusQuantity
        } else {
          this.replaceFormData.currentPiLabel =
            this.stickFilmFormData.piNegativeLabel
          this.replaceFormData.currentPiNum =
            this.stickFilmFormData.negativeSurplusQuantity
        }
      },
      replacePichange() {
        if (!this.replaceFormData.piLabelType) {
          return
        }
        if (
          this.replaceFormData.currentPiLabel ==
          this.replaceFormData.replacePiLabel
        ) {
          this.$message.error('新标签不能与当前标签相同')
          return
        }
        let data = {
          materialCode: this.stickFilmFormData.materialCode,
          orderId: this.stickFilmFormData.orderId,
          piType: this.replaceFormData.piLabelType
        }
        if (this.replaceFormData.piLabelType == 'A') {
          data.piPositiveLabel = this.replaceFormData.replacePiLabel
          checkPiPositive(data).then((res) => {
            console.log(res)
            this.replaceFormData.replacePiNum = res.data
            this.isBut = false
          })
        } else if (this.replaceFormData.piLabelType == 'B') {
          data.piNegativeLabel = this.replaceFormData.replacePiLabel
          checkPiPositive(data).then((res) => {
            console.log(res)
            this.replaceFormData.replacePiNum = res.data
            this.isBut = false
          })
        }
      },
      onEditBatch() {
        if (this.replaceType == 'cu') {
          this.stickFilmFormData.cuLabel = this.replaceFormData.replaceCuLabel
          this.stickFilmFormData.cuSurplusQuantity =
            this.replaceFormData.replaceCuNum
          this.replaceFormData.replaceCuLabel = ''
        } else if (this.replaceType == 'pi') {
          if (this.replaceFormData.piLabelType == 'A') {
            this.stickFilmFormData.piPositiveLabel =
              this.replaceFormData.replacePiLabel
            this.stickFilmFormData.positiveSurplusQuantity =
              this.replaceFormData.replacePiNum
          } else {
            this.stickFilmFormData.piNegativeLabel =
              this.replaceFormData.replacePiLabel
            this.stickFilmFormData.negativeSurplusQuantity =
              this.replaceFormData.replacePiNum
          }
        }
        this.$message.success('更换成功')
        this.dialogVisibleBatch = false
      }
    }
  }
</script>

<style scoped></style>
