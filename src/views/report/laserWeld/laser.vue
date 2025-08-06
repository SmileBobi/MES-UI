<template>
  <div class="common-container">
    <div class="laser_title">
      <h2>激光焊接报工</h2>
    </div>
    <el-tabs v-model="activeName" :before-leave="beforeHandle">
      <el-tab-pane label="治具报工" name="fixture">
        <custom-form
          ref="weldForm"
          label-width="100px"
          :form-config="laserFormConfig"
          :model="laserFormData"
          :header="true"
          label-position="right"
          footer-align="center"
        >
          <template #operationUser>
            <el-input v-model="username" disabled />
          </template>
          <template #operationUser>
            <el-input v-model="username" disabled />
          </template>
          <template #productionLine>
            <el-input v-model="productionLineName" disabled />
          </template>
          <template #equipment>
            <el-input v-model="equipmentName" disabled />
          </template>
          <template #materialProductionCode>
            <el-input
              v-model="laserFormData.materialProductionCode"
              :disabled="true"
            />
          </template>
          <template #abrasivesCode>
            <el-input v-model="laserFormData.abrasivesCode" :disabled="true" />
          </template>
          <template #footer>
            <div style="margin-left: -180px">
              <el-button :disabled="startReport" @click="beginReport">
                开始报工
              </el-button>
              <el-button :disabled="!startReport" @click="stopReport">
                结束报工
              </el-button>
              <!--            <el-button :disabled="!startReport" @click="cancelReport">产品编号重刷</el-button>-->
            </div>
          </template>
        </custom-form>
      </el-tab-pane>
      <el-tab-pane label="序列号报工" name="productionCode">
        <custom-form
          ref="weldForm"
          label-width="100px"
          :form-config="laserFormConfig"
          :model="laserFormData"
          :header="true"
          label-position="right"
          footer-align="center"
        >
          <template #operationUser>
            <el-input v-model="username" disabled />
          </template>
          <template #operationUser>
            <el-input v-model="username" disabled />
          </template>
          <template #productionLine>
            <el-input v-model="productionLineName" disabled />
          </template>
          <template #equipment>
            <el-input v-model="equipmentName" disabled />
          </template>
          <template #materialProductionCode>
            <el-input
              v-model="laserFormData.materialProductionCode"
              :disabled="true"
            />
          </template>
          <template #abrasivesCode>
            <el-input v-model="laserFormData.abrasivesCode" :disabled="true" />
          </template>
          <template #footer>
            <div style="margin-left: -180px">
              <el-button :disabled="startReport" @click="beginReport">
                开始报工
              </el-button>
              <el-button :disabled="!startReport" @click="stopReport">
                结束报工
              </el-button>
              <!-- <el-button :disabled="!startReport" @click="cancelReport">产品编号重刷</el-button>-->
            </div>
          </template>
        </custom-form>
      </el-tab-pane>
    </el-tabs>
    <audio
      ref="audio"
      class="audio"
      src="@/assets/mp3/laser1.mp3"
      controls
      id="warningAudioAlarm"
      hidden="true"
    ></audio>
    <audio
      ref="audio"
      class="audio"
      src="@/assets/mp3/alarm.mp3"
      controls
      id="warningAudioAlarm1"
      hidden="true"
    ></audio>
  </div>
</template>

<script>
  import {
    cancelReport,
    initLaserReport,
    laserReport
  } from '@/api/report/report'
  import { mapGetters } from 'vuex'
  import scan from '@/utils/scan'
  import { getPassingNumById } from '@/api/productOrderDetail'

  export default {
    computed: {
      ...mapGetters({
        username: 'user/username',
        equipmentId: 'user/equipmentId',
        equipmentName: 'user/equipmentName',
        productionLineName: 'user/productionLineName'
      }),
      laserFormConfig() {
        if (this.activeName == 'fixture') {
          return [
            // {label: '订单编号', prop: 'orderId', itemType: 'input', placeholder: '订单编号',disabled: true},
            // {label: '料号', itemType: 'input', prop: 'materialCode', placeholder: '料号', disabled: true},
            // {label: '生产数量', itemType: 'input', prop: 'plannedQuantity', placeholder: '生产数量', disabled: true},
            {
              label: '操作人员',
              itemType: 'input',
              prop: 'operationUser',
              hasSlot: true
            },
            {
              label: '产线名称',
              itemType: 'input',
              prop: 'productionLine',
              hasSlot: true
            },
            {
              label: '报工设备',
              itemType: 'input',
              prop: 'equipment',
              hasSlot: true
            },
            {
              label: '冶具编号',
              itemType: 'input',
              prop: 'abrasivesCode',
              hasSlot: true
            },
            {
              label: '报工数量',
              itemType: 'input',
              prop: 'weldQuantity',
              placeholder: '报工数量',
              disabled: true
            }
          ]
        } else {
          return [
            // {label: '订单编号', prop: 'orderId', itemType: 'input', placeholder: '订单编号',disabled: true},
            // {label: '料号', itemType: 'input', prop: 'materialCode', placeholder: '料号', disabled: true},
            // {label: '生产数量', itemType: 'input', prop: 'plannedQuantity', placeholder: '生产数量', disabled: true},
            {
              label: '操作人员',
              itemType: 'input',
              prop: 'operationUser',
              hasSlot: true
            },
            {
              label: '产线名称',
              itemType: 'input',
              prop: 'productionLine',
              hasSlot: true
            },
            {
              label: '报工设备',
              itemType: 'input',
              prop: 'equipment',
              hasSlot: true
            },
            {
              label: '产品序列号',
              itemType: 'input',
              prop: 'materialProductionCode',
              hasSlot: true
            },
            {
              label: '报工数量',
              itemType: 'input',
              prop: 'weldQuantity',
              placeholder: '报工数量',
              disabled: true
            }
          ]
        }
      }
    },
    watch: {
      'laserFormData.materialProductionCode': {
        immediate: false,
        async handler(newVal, oldVal) {
          console.log('materialProductionCode:', newVal)
          if (this.activeName == 'productionCode') {
            await this.report()
          }
        }
      },
      'laserFormData.abrasivesCode': {
        immediate: false,
        async handler(newVal, oldVal) {
          console.log('abrasivesCode:', newVal)
          if (this.activeName == 'fixture') {
            await this.report()
          }
        }
      }
    },
    data() {
      return {
        activeName: 'fixture',
        lastScanStr: undefined,
        laserFormData: {
          orderDetailId: '',
          // orderId: '',
          // materialCode: '',
          // plannedQuantity: null,
          materialProductionCode: '',
          abrasivesCode: '',
          weldQuantity: null
        },
        successReportId: '',
        startReport: false,
        reporting: false
      }
    },
    mounted() {
      scan.sub('', [], (str) => {
        console.log('报工类别', this.activeName)
        if (this.startReport && !this.reporting && str) {
          if (this.lastScanStr && this.lastScanStr === str) {
            this.$message({
              type: 'warning',
              dangerouslyUseHTMLString: true,
              message: '<h1>请勿重复扫码</h1>'
            })
          } else {
            this.lastScanStr = str
            if (str.indexOf('HJ') !== -1) {
              console.log('11111')
              if (this.activeName === 'fixture') {
                this.laserFormData.abrasivesCode = str
              } else {
                this.$message({
                  type: 'warning',
                  dangerouslyUseHTMLString: true,
                  message: '<h1>当前为序列号报工模式,请扫序列号码</h1>'
                })
              }
            } else {
              if (this.activeName === 'fixture') {
                console.log('222')
                this.$message({
                  type: 'warning',
                  dangerouslyUseHTMLString: true,
                  message: '<h1>当前为治具报工模式,请扫治具码</h1>'
                })
              } else {
                this.laserFormData.materialProductionCode = str
              }
            }
          }
        }
      })
    },
    beforeDestroy() {
      scan.unSub()
    },
    methods: {
      async beforeHandle() {
        let msg = '当前为治具报工，是否切换为序列号报工'
        if (this.activeName == 'productionCode') {
          msg = '当前为序列号报工，是否切换为治具报工'
        }
        await this.$confirm(msg)
          .then((_) => {
            this.startReport = false
            this.resetData()
            return true
          })
          .catch((_) => {
            return reject()
          })
      },
      cancelReport() {
        if (!this.successReportId) {
          return
        }
        let params = {
          reportId: this.successReportId
        }
        cancelReport(params).then(() => {
          this.laserFormData.weldQuantity = this.laserFormData.weldQuantity - 1
          this.successReportId = ''
          this.$message.success('产品重刷成功')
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
            this.resetData()
          })
          .catch(() => {})
      },
      beginReport() {
        // this.$refs.weldForm.validate((valid) => {
        //   if (valid) {
        //     if (this.laserFormData.weldQuantity != 0 && this.laserFormData.weldQuantity != null && this.laserFormData.weldQuantity === this.laserFormData.plannedQuantity) {
        //       this.$message.error(" 报工数量已到达订单计划数量！")
        //       return
        //     }
        //   }
        // })
        document.getElementById('warningAudioAlarm').pause()
        document.getElementById('warningAudioAlarm1').pause()
        this.startReport = true
      },
      //激光报工
      async report() {
        let result = true
        //初始化
        if (
          this.laserFormData.orderDetailId == null ||
          this.laserFormData.orderDetailId == ''
        ) {
          let data = {
            initType: this.activeName,
            abrasivesCode: '',
            materialProductionCode: '',
            equipmentId: this.equipmentId
          }
          if (this.activeName == 'fixture') {
            data.abrasivesCode = this.laserFormData.abrasivesCode

            if (
              this.laserFormData.abrasivesCode != null &&
              this.laserFormData.abrasivesCode != ''
            ) {
              await initLaserReport(data)
                .then((res) => {
                  this.laserFormData.orderDetailId = res.data.id
                  // this.laserFormData.orderId = res.data.orderId;
                  // this.laserFormData.materialCode = res.data.materialCode;
                  // this.laserFormData.plannedQuantity = res.data.plannedQuantity;
                  this.laserFormData.weldQuantity = res.data.okQuantity
                })
                .catch((_) => {
                  return console.log('结束了')
                })
            }
          } else {
            data.materialProductionCode =
              this.laserFormData.materialProductionCode

            if (
              this.laserFormData.materialProductionCode != null &&
              this.laserFormData.materialProductionCode != ''
            ) {
              await initLaserReport(data)
                .then((res) => {
                  this.laserFormData.orderDetailId = res.data.id
                  // this.laserFormData.orderId = res.data.orderId;
                  // this.laserFormData.materialCode = res.data.materialCode;
                  // this.laserFormData.plannedQuantity = res.data.plannedQuantity;
                  this.laserFormData.weldQuantity = res.data.okQuantity
                })
                .catch((_) => {
                  return console.log('结束了')
                })
            }
          }
        }
        if (this.activeName == 'fixture') {
          if (!this.laserFormData.abrasivesCode) {
            return
          }
          const rule = /^[A-Za-z0-9]/
          if (!rule.test(this.laserFormData.abrasivesCode.trim())) {
            this.$message.error('治具编码只支持数字和英文！')
            return
          }
        } else {
          if (!this.laserFormData.materialProductionCode) {
            return
          }
        }

        this.reporting = true
        let params = {
          materialProductionCode: this.laserFormData.materialProductionCode,
          abrasivesCode: this.laserFormData.abrasivesCode,
          // materialCode: this.laserFormData.materialCode,
          // orderId: this.laserFormData.orderId,
          equipmentId: this.equipmentId,
          laserReportType: this.activeName
        }
        await laserReport(params)
          .then((res) => {
            console.log('res:', res)
            // this.successReportId = res.data.reportId
            document.getElementById('warningAudioAlarm').play()
            this.$message.success('报工成功')
          })
          .catch((err) => {
            console.log('err:', err)
            document.getElementById('warningAudioAlarm1').play()
            this.$message.success('报工失败')
          })
          .finally(() => {
            this.lastScanStr = undefined
            this.laserFormData.materialProductionCode = ''
            this.laserFormData.abrasivesCode = ''
            this.reporting = false
          })

        if (
          this.laserFormData.orderDetailId != null &&
          this.laserFormData.orderDetailId != ''
        ) {
          //查询报工数量
          await getPassingNumById({
            id: this.laserFormData.orderDetailId
          }).then((res) => {
            console.log('orderInfo：', res.data)
            this.laserFormData.weldQuantity = res.data
          })
        }
      },
      resetData() {
        this.$refs.weldForm.$refs.customForm.resetFields()
        this.successReportId = ''
        this.lastScanStr = undefined
        this.reporting = false
        this.laserFormData.orderDetailId = ''
        this.laserFormData.materialProductionCode = ''
        this.laserFormData.abrasivesCode = ''
        this.laserFormData.weldQuantity = null
      }
    }
  }
</script>

<style scoped>
  .laser_title {
    margin-top: -15px;
  }
</style>
