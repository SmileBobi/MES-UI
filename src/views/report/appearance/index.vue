<template>
  <div class="common-container">
    <div class="laser_title">
      <h2>FQC报工</h2>
    </div>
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
          <el-button @click="emptyNub">清空播报</el-button>
        </div>
      </template>
    </custom-form>
    <div>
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
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/1.mp3"
        controls
        id="warningAudio1"
        hidden="true"
      ></audio>
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/2.mp3"
        controls
        id="warningAudio2"
        hidden="true"
      ></audio>
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/3.mp3"
        controls
        id="warningAudio3"
        hidden="true"
      ></audio>
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/4.mp3"
        controls
        id="warningAudio4"
        hidden="true"
      ></audio>
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/5.mp3"
        controls
        id="warningAudio5"
        hidden="true"
      ></audio>
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/6.mp3"
        controls
        id="warningAudio6"
        hidden="true"
      ></audio>
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/7.mp3"
        controls
        id="warningAudio7"
        hidden="true"
      ></audio>
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/8.mp3"
        controls
        id="warningAudio8"
        hidden="true"
      ></audio>
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/9.mp3"
        controls
        id="warningAudio9"
        hidden="true"
      ></audio>
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/10.mp3"
        controls
        id="warningAudio10"
        hidden="true"
      ></audio>
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/11.mp3"
        controls
        id="warningAudio11"
        hidden="true"
      ></audio>
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/12.mp3"
        controls
        id="warningAudio12"
        hidden="true"
      ></audio>
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/13.mp3"
        controls
        id="warningAudio13"
        hidden="true"
      ></audio>
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/14.mp3"
        controls
        id="warningAudio14"
        hidden="true"
      ></audio>
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/15.mp3"
        controls
        id="warningAudio15"
        hidden="true"
      ></audio>
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/16.mp3"
        controls
        id="warningAudio16"
        hidden="true"
      ></audio>
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/17.mp3"
        controls
        id="warningAudio17"
        hidden="true"
      ></audio>
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/18.mp3"
        controls
        id="warningAudio18"
        hidden="true"
      ></audio>
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/19.mp3"
        controls
        id="warningAudio19"
        hidden="true"
      ></audio>
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/20.mp3"
        controls
        id="warningAudio20"
        hidden="true"
      ></audio>
    </div>
    <el-dialog
      title="异常编码"
      :visible.sync="batchDialogVisible"
      @close="batchResultClose"
      width="20%"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <el-input v-model="errorCode" ref="errorCodeinp" placeholder="请输入" />
      <span slot="footer" class="dialog-footer">
        <el-button @click="onError()">确定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import {
    initAppearanceReport,
    appearanceReport
  } from '@/api/report/appearance'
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
        return [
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
            label: '序列号',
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
          },
          {
            itemType: 'select',
            label: '操作类型',
            prop: 'operationType',
            enum: 'OPERATE_TYPE'
          },

          {
            itemType: 'input',
            label: '播报数量',
            prop: 'broadcastNub',
            disabled: this.broadcastNubDisabled
          },
          {
            itemType: 'radio',
            label: '结果',
            prop: 'result',
            enum: 'OK_NG'
          }
        ]
      }
    },
    watch: {
      'laserFormData.materialProductionCode': {
        immediate: false,
        async handler(newVal) {
          console.log('materialProductionCode:', newVal)
          await this.report()
        }
      }
    },
    data() {
      return {
        lastScanStr: undefined,
        laserFormData: {
          orderDetailId: '',
          operationType: '1',
          errorCode: '',
          // plannedQuantity: null,
          materialProductionCode: '',
          weldQuantity: null,
          result: 1,
          broadcastNub: 20
        },
        successReportId: '',
        startReport: false,
        reporting: false,
        countNub: 1,
        broadcastNubDisabled: false,
        batchDialogVisible: false,
        errorCode: '',
        changeStr: '',
        isMate: true
      }
    },
    mounted() {
      if (this.equipmentId.indexOf('FQC') == -1) {
        this.$message({
          type: 'error',
          dangerouslyUseHTMLString: true,
          message: '<h1>设备定位工序失败！</h1>'
        })
        this.isMate = false
      }
      scan.sub('', [], (str) => {
        if (this.startReport && !this.reporting && str) {
          if (this.lastScanStr && this.lastScanStr === str) {
            this.$message({
              type: 'warning',
              dangerouslyUseHTMLString: true,
              message: '<h1>请勿重复扫码</h1>'
            })
          } else {
            if (this.laserFormData.result == 0) {
              this.batchDialogVisible = true

              this.$nextTick(() => {
                this.$refs.errorCodeinp.focus()
              })
              this.errorCode = ''
              this.changeStr = str
            } else {
              this.errorCode = ''
              this.lastScanStr = str
              this.laserFormData.materialProductionCode = str
            }
          }
        }
      })
    },
    beforeDestroy() {
      scan.unSub()
    },
    methods: {
      onError() {
        if (!this.errorCode) {
          this.$message({
            type: 'warning',
            dangerouslyUseHTMLString: true,
            message: '<h1>请填写异常编码</h1>'
          })
        } else {
          this.lastScanStr = this.changeStr
          this.laserFormData.materialProductionCode = this.changeStr
          this.batchDialogVisible = false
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
            this.resetData()
          })
          .catch(() => {})
      },
      beginReport() {
        if (!this.isMate) {
          return this.$baseMessage('设备定位工序失败！', 'error')
        }
        // this.$refs.weldForm.validate((valid) => {
        //   if (valid) {
        //     if (this.laserFormData.weldQuantity != 0 && this.laserFormData.weldQuantity != null && this.laserFormData.weldQuantity === this.laserFormData.plannedQuantity) {
        //       this.$message.error(" 报工数量已到达订单计划数量！")
        //       return
        //     }
        //   }
        // })
        if (this.laserFormData.broadcastNub > 20) {
          return this.$message.error(' 播报数量最大20！')
        }
        document.getElementById('warningAudioAlarm').pause()
        document.getElementById('warningAudioAlarm1').pause()
        this.broadcastNubDisabled = true
        this.startReport = true
      },
      //报工
      async report() {
        let result = true
        //初始化
        if (
          this.laserFormData.orderDetailId == null ||
          this.laserFormData.orderDetailId == ''
        ) {
          let data = {
            materialProductionCode: '',
            equipmentId: this.equipmentId
          }

          data.materialProductionCode =
            this.laserFormData.materialProductionCode

          if (
            this.laserFormData.materialProductionCode != null &&
            this.laserFormData.materialProductionCode != ''
          ) {
            await initAppearanceReport(data)
              .then((res) => {
                console.log(res)
                this.laserFormData.orderDetailId = res.data.id
                this.laserFormData.weldQuantity = res.data.okQuantity
              })
              .catch((_) => {
                return
              })
          }
        }
        if (!this.laserFormData.materialProductionCode) {
          return
        }
        // if (this.laserFormData.result == 0 && !this.laserFormData.errorCode) {
        //   return this.$message.error('请输入异常编码！')
        // }
        this.reporting = true
        let params = {
          materialProductionCode: this.laserFormData.materialProductionCode,
          result: this.laserFormData.result,
          equipmentId: this.equipmentId,
          operationType: this.laserFormData.operationType,
          errorCode: this.errorCode,
          reportType: 1007
        }
        if (this.laserFormData.result == 1) {
          params.errorCode = ''
        } else {
          params.errorCode = this.errorCode
        }
        await appearanceReport(params)
          .then((res) => {
            this.soundSelect(this.countNub)
            if (this.countNub >= this.laserFormData.broadcastNub) {
              this.countNub = 1
            } else {
              this.countNub++
            }
            // document.getElementById('warningAudioAlarm1').play()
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
        this.laserFormData.weldQuantity = null
        this.laserFormData.broadcastNub = 20
        this.broadcastNubDisabled = false
        this.countNub = 1
      },
      emptyNub() {
        this.countNub = 1
      },
      soundSelect(num) {
        console.log(num)
        switch (num) {
          case 1:
            document.getElementById('warningAudio1').play()
            break
          case 2:
            document.getElementById('warningAudio2').play()
            break
          case 3:
            document.getElementById('warningAudio3').play()
            break
          case 4:
            document.getElementById('warningAudio4').play()
            break
          case 5:
            document.getElementById('warningAudio5').play()
            break
          case 6:
            document.getElementById('warningAudio6').play()
            break
          case 7:
            document.getElementById('warningAudio7').play()
            break
          case 8:
            document.getElementById('warningAudio8').play()
            break
          case 9:
            document.getElementById('warningAudio9').play()
            break
          case 10:
            document.getElementById('warningAudio10').play()
            break
          case 11:
            document.getElementById('warningAudio11').play()
            break
          case 12:
            document.getElementById('warningAudio12').play()
            break
          case 13:
            document.getElementById('warningAudio13').play()
            break
          case 14:
            document.getElementById('warningAudio14').play()
            break
          case 15:
            document.getElementById('warningAudio15').play()
            break
          case 16:
            document.getElementById('warningAudio16').play()
            break
          case 17:
            document.getElementById('warningAudio17').play()
            break
          case 18:
            document.getElementById('warningAudio18').play()
            break
          case 19:
            document.getElementById('warningAudio19').play()
            break
          case 20:
            document.getElementById('warningAudio20').play()
            break
        }
      },
      batchResultClose() {
        this.batchDialogVisible = false
      }
    }
  }
</script>

<style scoped>
  .laser_title {
    margin-top: -15px;
  }
</style>
