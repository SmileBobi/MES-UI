<template>
  <div class="common-container">
    <custom-form
      :form-config="formConfig"
      :rules="formRule"
      :model="reportData"
      label-width="100px"
      label-position="right"
      footer-align="center"
      :column="4"
      ref="form"
    >
      <template #operationUser>
        <el-input v-model="username" disabled />
      </template>
      <template #materialCode>
        <filter-select
          v-model="reportData.materialCode"
          :options="materialList"
          :disabled="startReport"
          option-label="code"
          option-value="code"
          @change="materialCodeChange"
        ></filter-select>
      </template>
      <template #productionLine>
        <el-input v-model="productionLineName" disabled />
      </template>
      <template #equipmentId>
        <el-input v-model="equipmentId" disabled />
      </template>
      <template #equipment>
        <el-input v-model="equipmentName" disabled />
      </template>
      <template #materialProductCode>
        <el-input
          id="scanInput"
          :disabled="!startReport"
          v-model="materialProductionCode"
        />
      </template>
      <template #packageIndex>
        <flex>
          <el-input
            disabled
            style="width: 80px"
            v-model="currentPackageIndex"
          />
          <span style="margin-left: 10px">个</span>
        </flex>
      </template>
      <template #materialProductCodeLength>
        <el-input v-model="materialProductCodeLength" disabled />
      </template>
      <template #message>
        <el-input
          type="textarea"
          :disabled="!startReport"
          v-model="reportSuccessMessage"
        />
      </template>
      <template #status>
        <el-select v-model="status" disabled placeholder="">
          <el-option
            v-for="item in PACKAGE_CODE_STATUS"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
      </template>
      <template #customId>
        <filter-select
          v-model="reportData.customId"
          :options="customList"
          option-label="customId"
          option-value="customId"
          :disabled="customIdDsb"
          @change="customChange"
        ></filter-select>
      </template>
      <template #footer>
        <div style="margin-left: -150px">
          <el-button :disabled="startReport" @click="beginReport">
            开始报工
          </el-button>
          <!--        <el-button :disabled="!startReport" @click="report">报工</el-button>-->
          <el-button :disabled="!startReport" @click="stopReport">
            结束报工
          </el-button>
          <el-button :disabled="!startReport" @click="pickNewPackage">
            强制结箱
          </el-button>
          <!-- <el-button
            :disabled="!startReport || !successReportId"
            @click="cancelReport"
          >
            产品编号重刷
          </el-button> -->
          <el-button :disabled="!startReport" @click="changePackageCode">
            切换箱号
          </el-button>
          <printer
            ref="printer"
            :isEditPrintNum="true"
            :editPrintNumToDefalut="printNum"
            style="margin-top: -33px; margin-left: 541px"
            :print-type="printType"
            :print-data="printData"
            @before-print="printBeforeToDo"
            :print-disable="printDisable"
          />
        </div>
      </template>
    </custom-form>

    <el-dialog
      title="切换箱号"
      :visible.sync="showPackageView"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :show-close="false"
      width="30%"
    >
      <el-row style="margin-top: 20px">
        <el-col :span="3">
          <span style="height: 32px; line-height: 32px">箱号编码</span>
        </el-col>
        <el-col :span="12">
          <filter-select
            style="display: inline"
            v-model="selectPackageCode"
            :options="packageCodeList"
            option-label="packageCode"
            option-value="packageCode"
          ></filter-select>
        </el-col>
      </el-row>
      <span slot="footer" class="dialog-footer">
        <el-button @click="showPackageView = false">取 消</el-button>
        <el-button type="primary" @click="packageCodeConfirm">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import scan from '@/utils/scan'
  import {
    packageReport,
    cancelReport,
    undonePackageCode,
    getUndonePackageCodeByMaterialCode
  } from '@/api/report/report'
  import { mapGetters } from 'vuex'
  import Vue from 'vue'
  import { queryAll, detail } from '@/api/material/material'
  import FilterSelect from '@/components/FilterSelect'
  import dayjs from 'dayjs'
  import Printer from '@/components/Printer'
  import {
    getDetailByFactoryMaterialNumber,
    getPackageNumberDetails
  } from '@/api/mesCustomMaterialComparison'
  import { allVerifyRule } from '@/api/reportCodeRules'

  export default {
    name: 'PackageReport',
    components: { Printer, FilterSelect },
    data() {
      return {
        verifyRule: [],
        isMate: true,
        PACKAGE_CODE_STATUS: [
          { label: '否', value: 1 },
          { label: '是', value: 2 }
        ],
        status: '',
        printNum: 2,
        reporting: false,
        showPackageView: false,
        packageCodeList: [],
        selectPackageCode: '',
        currentPackageIndex: 0,
        startReport: false,
        successReportId: '',
        materialProductionCode: '',
        materialList: [],
        reportData: {
          orderId: '',
          materialCode: '',
          packageType: 'CLINE42201050021',
          packageCode: '',
          plannedQuantity: '',
          materialProductionCode: '',
          accomplishQuantity: '',
          packageCapacity: 0,
          customId: ''
        },
        labelPrintData: {
          customId: '',
          factoryMaterialNumber: '',
          customMaterialNumber: '',
          today: '',
          quantity: '',
          packageNumber: ''
        },
        isProject: '',
        customIdDsb: true,
        customList: []
      }
    },
    computed: {
      ...mapGetters({
        username: 'user/username',
        equipmentId: 'user/equipmentId',
        equipmentName: 'user/equipmentName',
        productionLineName: 'user/productionLineName'
      }),
      formConfig() {
        return [
          { itemType: 'title', value: '包装报工' },
          {
            itemType: 'input',
            prop: 'orderId',
            label: '订单编号',
            disabled: true
          },
          {
            itemType: 'select',
            prop: 'materialCode',
            label: '料号',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'plannedQuantity',
            label: '生产数量',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'productionLine',
            label: '产线',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'equipmentId',
            label: '报工设备编码',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'equipment',
            label: '报工设备名称',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'operationUser',
            label: '操作人员',
            hasSlot: true,
            span: 2
          },
          {
            itemType: 'input',
            prop: 'packageCapacity',
            label: '满箱数',
            disabled: this.startReport,
            type: 'int'
          },
          {
            itemType: 'input',
            prop: 'packageType',
            label: '箱号',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'packageCode',
            label: '箱号编码',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'packageIndex',
            label: '本箱第',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'materialProductCode',
            label: '产品序列号',
            hasSlot: true,
            span: 2
          },
          {
            itemType: 'input',
            prop: 'materialProductCodeLength',
            label: '长度',
            hasSlot: true
          },
          {
            itemType: 'select',
            prop: 'status',
            label: '尾数箱',
            hasSlot: true,
            enum: 'PACKAGE_CODE_STATUS'
          },
          {
            itemType: 'input',
            prop: 'message',
            label: '过站信息',
            span: 2,
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'accomplishQuantity',
            label: '过站数量',
            disabled: true
          },
          {
            itemType: 'select',
            prop: 'customId',
            label: '客户编码',
            hasSlot: true
          }
        ]
      },
      // formRule() {
      //   if (!this.startReport) {
      //     return {
      //       packageCapacity: [
      //         { required: true, message: '请输入满箱数', trigger: 'blur' },
      //         {
      //           validator: (rule, value, callback) => {
      //             if (value <= 0) {
      //               callback(new Error('满箱数不能小于0'))
      //             } else {
      //               callback()
      //             }
      //           },
      //           trigger: 'blur'
      //         }
      //       ],
      //       materialCode: [
      //         { required: true, message: '请选择报工物料', trigger: 'blur' }
      //       ]
      //     }
      //   }
      // },
      // reportSuccessMessage() {
      //   if (
      //     this.reportData.materialProductionCode &&
      //     this.reportData.accomplishQuantity
      //   ) {
      //     return (
      //       this.reportData.materialProductionCode +
      //       '。PASS。工单包装数：' +
      //       this.currentPackageIndex
      //     )
      //   }
      // },
      materialProductCodeLength() {
        return this.materialProductionCode.length
      },
      printDisable() {
        if (
          this.reportData.materialCode &&
          this.reportData.packageCode &&
          this.startReport
        ) {
          return false
        }
        return true
      },
      printType() {
        if (this.isProject === '否') {
          return 'packageLabelNoProject'
        }
        return 'packageLabel'
      },
      printData() {
        return {
          customId: this.labelPrintData.customId,
          materialCode: this.labelPrintData.materialCode,
          customMaterialNumber: this.labelPrintData.customMaterialNumber,
          today: dayjs().format('YYYY-MM-DD'),
          quantity: this.labelPrintData.quantity
        }
      }
    },
    mounted() {
      this.initMaterialList()
      this.getUndonePackageCode()
      this.initVerifyRule()
      console.log('1111111111111111111111111111111111111111111111111')
      if (this.equipmentId.indexOf('BZ') == -1 || !this.equipmentId) {
        this.isMate = false
        this.$message({
          type: 'error',
          dangerouslyUseHTMLString: true,
          message: '<h1>设备定位工序失败！</h1>'
        })
      }
      scan.sub('scanInput', [], (str) => {
        if (this.startReport) {
          if (this.reporting) {
            this.$baseMessage('正在报工,请稍等', 'error')
            return
          }
          this.materialProductionCode = str
          this.report()
        }
      })
    },
    methods: {
      initVerifyRule() {
        allVerifyRule().then((res) => {
          this.verifyRule = res.data.map((item) => {
            return {
              type: item.type,
              flag: item.flag,
              index: item.subscript
            }
          })
          console.log(this.verifyRule)
        })
      },
      customChange() {
        this.customList.forEach((i) => {
          if (i.customId == this.reportData.customId) {
            this.reportData.customMaterialNumber = i.customMaterialNumber
          }
        })
      },
      materialCodeChange() {
        let data = {
          materialCode: this.reportData.materialCode
        }
        detail(data).then((res) => {
          // this.customList = res.data
          this.isProject = res.data.isProject
        })
        let params = {
          customId: '',
          factoryMaterialNumber: this.reportData.materialCode
        }
        getDetailByFactoryMaterialNumber(params).then((res) => {
          this.customList = res.data
          if (res.data.length > 1) {
            this.customIdDsb = false
            this.reportData.customId = ''
          } else {
            this.customIdDsb = true
            let detail = res.data[0]
            if (detail && detail.customMaterialNumber) {
              this.reportData.customId = detail.customId
              this.labelPrintData.customId = detail.customId
              this.labelPrintData.customMaterialNumber =
                detail.customMaterialNumber
              this.labelPrintData.customId = detail.customId
            } else {
              this.labelPrintData.customMaterialNumber = ''
              this.$message({
                type: 'error',
                dangerouslyUseHTMLString: true,
                message:
                  '<h1>厂内料号对应的客户料号不存在，请先添加客户物料对照信息！</h1>'
              })
            }
          }
          console.log(res)
        })
      },
      packageCodeConfirm: function () {
        if (this.selectPackageCode === '') {
          this.$message.warning('请选择产品箱号')
          return
        }
        this.showPackageView = false
        this.reportData.packageCode = this.selectPackageCode
        let packageEntity = this.packageCodeList.find(
          (item) => item.packageCode === this.selectPackageCode
        )
        this.currentPackageIndex = packageEntity.accomplishQuantity
        this.reportData.packageCapacity = packageEntity.packageCapacity
        this.selectPackageCode = ''
      },
      changePackageCode() {
        let param = {
          materialCode: this.reportData.materialCode
        }

        this.UndonePackageCodeByMaterialCode(param)
        //this.getUndonePackageCode()
        this.showPackageView = true
      },
      initMaterialList() {
        queryAll().then((res) => {
          this.materialList = res.data
        })
      },
      beginReport() {
        if (!this.isMate) {
          return this.$baseMessage('设备定位工序失败！', 'error')
        }
        this.$refs.form.validate((valid) => {
          if (valid) {
            // 校验该料号是否有客户物料对照关系
            // let info = {
            //   customId: '',
            //   factoryMaterialNumber: this.reportData.materialCode
            // }
            // getDetailByFactoryMaterialNumber(info).then((res) => {
            //   console.log(res, '111')
            //   if (!res.data) {
            //     this.$baseMessage('请先添加客户物料对照关系！', 'error')
            //   } else {
            //     this.startReport = true
            //   }
            // })
            if (!this.reportData.customId) {
              this.$baseMessage('请先添加客户物料对照关系！', 'error')
            } else {
              this.startReport = true
            }
          }
        })
      },
      stopReport() {
        this.$confirm('确定结束报工吗？', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        })
          .then(() => {
            this.startReport = false
            this.reportData.packageCode = ''
            this.resetData()
          })
          .catch(() => {})
      },
      report() {
        if (!this.materialProductionCode) {
          return
        }
        if (
          !this.verifyMaterial(
            this.materialProductionCode,
            this.reportData.materialCode
          )
        ) {
          return this.$baseMessage(
            '订单的产品编码与二维码不匹配,请检查选择的生产订单!',
            'error'
          )
        }
        this.reporting = true
        let params = {
          packageType: this.reportData.packageType,
          materialProductionCode: this.materialProductionCode,
          equipmentId: this.equipmentId,
          customId: this.reportData.customId,
          materialCode: this.reportData.materialCode,
          packageCode: this.reportData.packageCode,
          packageCapacity: this.reportData.packageCapacity
        }
        packageReport(params)
          .then((res) => {
            this.$message.success('报工成功')
            // if (this.currentPackageIndex >= this.reportData.packageCapacity) {
            //   this.currentPackageIndex = 1
            // } else {
            //   this.currentPackageIndex = this.currentPackageIndex + 1
            // }
            this.reportData.orderId = res.data.orderId
            this.reportData.plannedQuantity = res.data.orderInfo.plannedQuantity
            this.reportData.materialProductionCode = this.materialProductionCode
            this.reportData.accomplishQuantity =
              res.data.orderInfo.accomplishQuantity

            this.reportData.packageCode =
              res.data.packageRecordsOutput.packageCode
            this.status = res.data.packageRecordsOutput.status
            this.reportData.packageCapacity =
              res.data.packageRecordsOutput.packageCapacity
            this.currentPackageIndex =
              res.data.packageRecordsOutput.accomplishQuantity
            this.successReportId = res.data.reportId

            if (
              res.data.packageRecordsOutput.accomplishQuantity ===
              res.data.packageRecordsOutput.packageCapacity
            ) {
              //this.$baseMessage('已满箱', 'error')
              Vue.swal({
                title: '已满箱',
                icon: 'warning',
                iconColor: '#E3170D',
                allowOutsideClick: false,
                width: 900,
                heightAuto: false,
                allowEscapeKey: true,
                allowEnterKey: false,
                customClass: {
                  icon: 'big-alert-icon',
                  title: 'big-title'
                },
                confirmButtonText: '打印'
              }).then((result) => {
                if (result.isConfirmed) {
                  this.$refs.printer.print()
                }
              })
            }
          })
          .finally(() => {
            this.reporting = false
          })
      },
      print() {},
      cancelReport() {
        if (!this.successReportId) {
          return
        }
        let params = {
          reportId: this.successReportId
        }
        cancelReport(params).then((res) => {
          this.currentPackageIndex = this.currentPackageIndex - 1
          this.resetData()
        })
      },
      pickNewPackage() {
        this.$prompt('管理员密码', '请输入管理员密码', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          inputValidator: (val) => {
            if (val === '5B70A99e5227C8785d3B460D4b0B576D') {
              return true
            }
            return false
          },
          inputErrorMessage: '密码不正确'
        })
          .then(({ value }) => {
            this.reportData.packageCode = ''
            this.currentPackageIndex = 0
            this.resetData()
          })
          .catch(() => {})
      },
      resetData() {
        this.materialProductionCode = ''

        this.reportData.orderId = ''
        this.reportData.plannedQuantity = 0
        this.reportData.materialProductionCode = ''
        this.reportData.accomplishQuantity = 0

        this.successReportId = ''
      },
      getUndonePackageCode() {
        undonePackageCode().then((res) => {
          this.packageCodeList = res.data
          console.log('报工箱号：', res.data)
        })
      },
      UndonePackageCodeByMaterialCode(data) {
        getUndonePackageCodeByMaterialCode(data).then((res) => {
          this.packageCodeList = res.data
          console.log('报工箱号：', res.data)
        })
      },
      async printBeforeToDo(printDataList, printNum) {
        let params = {
          materialCode: this.reportData.materialCode,
          packageNumber: this.reportData.packageCode,
          customId: this.reportData.customId
        }
        await getPackageNumberDetails(params).then((res) => {
          if (res.data) {
            this.labelPrintData.customId = res.data.customId
            this.labelPrintData.factoryMaterialNumber =
              res.data.factoryMaterialNumber
            this.labelPrintData.customMaterialNumber =
              res.data.customMaterialNumber
            this.labelPrintData.today = dayjs(res.data.createTime).format(
              'YYYY-MM-DD'
            )
            this.labelPrintData.quantity = this.reportData.packageCapacity
            this.labelPrintData.packageNumber = this.reportData.packageCode
            for (let i = 0; i < printNum; i++) {
              printDataList[i] = this.labelPrintData
            }
          }
        })
      },
      verifyMaterial(materialProductionCode, materialCode) {
        // if (materialProductionCode.length < 17) {
        //   return false;
        // }
        // var codeNumber = materialCode.substr(materialCode.length - 4, 4);
        let codeNumber = materialCode.substr(
          materialCode.length - 4,
          materialCode.length
        )
        console.log('get codeNum:' + codeNumber)
        if (codeNumber === undefined) {
          return false
        }
        // if(materialCode.indexOf("KYCPWJ")>-1){
        //   console.log("2");
        //   codeNumber = materialCode.substr(materialCode.length - 5, 5);
        // }
        let verify = this.verifyRule.find((item) => item.type === codeNumber)
        console.log('verify:' + verify)
        if (verify === undefined || verify === null) {
          return false
          // return true
        }
        console.log(
          'index before: ' + materialProductionCode.indexOf(verify.flag)
        )

        console.log('index after: ' + verify.index)
        return materialProductionCode.indexOf(verify.flag) === verify.index
      }
    },

    beforeDestroy() {
      scan.unSub()
    }
  }
</script>

<style scoped></style>
