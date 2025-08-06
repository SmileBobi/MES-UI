<template>
  <div class="common-container">
    <el-switch
      v-model="weldFormData.isTcoLotCheck"
      inactive-text="新逻辑报工"
      style="padding: 10px 0 20px 0"
    ></el-switch>
    <custom-form
      ref="weldForm"
      label-width="100px"
      :form-config="weldFormConfig"
      :rules="weldRules"
      :model="weldFormData"
      label-position="right"
      footer-align="center"
    >
      <template slot="orderId" slot-scope="scope">
        <input-search
          v-model="weldFormData.orderId"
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
          v-model="weldFormData.materialProductionCode"
          :disabled="true"
        />
      </template>
      <template #abrasivesCode>
        <el-input v-model="weldFormData.abrasivesCode" :disabled="true" />
      </template>
      <template #tcoLot1>
        <el-input
          v-if="batchNum == 1 || batchNum == 2 || batchNum == 3"
          v-model="weldFormData.tcoLot1"
          :disabled="TCOLOTDsb1"
          @change="tcolotChange()"
        />
        <el-input
          v-else
          v-model="weldFormData.tcoLot1"
          @change="tcolotChange()"
        />
      </template>
      <template #footer>
        <span></span>
      </template>
    </custom-form>

    <custom-form
      ref="weldForm"
      label-width="100px"
      :form-config="cuFormConfig"
      :model="cuFormData"
      label-position="right"
      footer-align="center"
    >
      <template #footer>
        <el-button :disabled="startReport" @click="beginReport">
          开始报工
        </el-button>
        <el-button :disabled="!startReport" @click="stopReport">
          结束报工
        </el-button>
        <el-button @click="emptyCode">清空治具</el-button>
      </template>
    </custom-form>
    <div>
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/alarm.mp3"
        controls
        id="warningAudioAlarm"
        hidden="true"
      ></audio>
      <audio
        ref="audio"
        class="audio"
        src="@/assets/mp3/0.mp3"
        controls
        id="warningAudio0"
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
    </div>
    <el-dialog
      title="更改批次"
      :visible.sync="dialogVisibleBatch"
      @close="dialogVisibleBatch = false"
      width="40%"
    >
      <custom-form
        label-width="80px"
        :footer="false"
        :form-config="batchFormConfig"
        :model="batchFormData"
        :rules="batchRules"
        :column="1"
      ></custom-form>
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
  import { weldReport, getGaugeUsed, switchTcoLot } from '@/api/report/report'
  import { getMaterialByCode } from '@/api/tcoRetrospect/feeding/feeding'
  import { allVerifyRule } from '@/api/reportCodeRules'
  import { getPassingNumber } from '@/api/productOrderDetail'
  import { pageQuery } from '@/api/productOrder'
  import { mapGetters } from 'vuex'
  import Vue from 'vue'
  import scan from '@/utils/scan'
  import { getGaugeBindNum } from '@/api/gauge'
  import { getMaterialBatch } from '@/api/materialBatch'

  export default {
    computed: {
      ...mapGetters({
        username: 'user/username',
        equipmentId: 'user/equipmentId',
        equipmentName: 'user/equipmentName',
        productionLineName: 'user/productionLineName',
        productionLineId: 'user/productionLineId'
      }),
      weldFormConfig() {
        if (this.batchNum == 1) {
          return [
            { itemType: 'title', value: '焊接报工' },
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
              label: '生产数量',
              itemType: 'input',
              prop: 'plannedQuantity',
              placeholder: '生产数量',
              disabled: true
            },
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
            },
            {
              label: 'TCO厂商',
              itemType: 'select',
              prop: 'firmType',
              enum: 'FIRM_TYPE',
              placeholder: '请选择',
              disabled: this.codeDsb
            },
            {
              label: this.tcoLotName1,
              itemType: 'input',
              prop: 'tcoLot1',
              placeholder: '请输入',
              hasSlot: true
            }
          ]
        } else if (this.batchNum == 2) {
          return [
            { itemType: 'title', value: '焊接报工' },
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
              label: '生产数量',
              itemType: 'input',
              prop: 'plannedQuantity',
              placeholder: '生产数量',
              disabled: true
            },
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
            },
            {
              label: 'TCO厂商',
              itemType: 'select',
              prop: 'firmType',
              enum: 'FIRM_TYPE',
              placeholder: '请选择',
              disabled: this.codeDsb
            },
            {
              label: this.tcoLotName1,
              itemType: 'input',
              prop: 'tcoLot1',
              placeholder: '请输入',
              hasSlot: true
            },
            {
              label: this.tcoLotName2,
              itemType: 'input',
              prop: 'tcoLot2',
              placeholder: '请输入',
              disabled: this.TCOLOTDsb2
            }
          ]
        } else if (this.batchNum == 3) {
          return [
            { itemType: 'title', value: '焊接报工' },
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
              label: '生产数量',
              itemType: 'input',
              prop: 'plannedQuantity',
              placeholder: '生产数量',
              disabled: true
            },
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
            },
            {
              label: 'TCO厂商',
              itemType: 'select',
              prop: 'firmType',
              enum: 'FIRM_TYPE',
              placeholder: '请选择',
              disabled: this.codeDsb
            },
            {
              label: this.tcoLotName1,
              itemType: 'input',
              prop: 'tcoLot1',
              placeholder: '请输入',
              hasSlot: true
            },
            {
              label: this.tcoLotName2,
              itemType: 'input',
              prop: 'tcoLot2',
              placeholder: '请输入',
              disabled: this.TCOLOTDsb2
            },
            {
              label: this.tcoLotName3,
              itemType: 'input',
              prop: 'tcoLot3',
              placeholder: '请输入',
              disabled: this.TCOLOTDsb3
            }
          ]
        } else {
          return [
            { itemType: 'title', value: '焊接报工' },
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
              label: '生产数量',
              itemType: 'input',
              prop: 'plannedQuantity',
              placeholder: '生产数量',
              disabled: true
            },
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
            },
            {
              label: 'TCO厂商',
              itemType: 'select',
              prop: 'firmType',
              enum: 'FIRM_TYPE',
              placeholder: '请选择',
              disabled: this.codeDsb
            },
            {
              label: 'TCO LOT1',
              itemType: 'input',
              prop: 'tcoLot1',
              placeholder: '请输入',
              hasSlot: true
            }
          ]
        }
      }
    },
    watch: {
      'weldFormData.materialProductionCode': {
        immediate: false,
        async handler(newVal, oldVal) {
          console.log('materialProductionCode:', newVal)
          await this.report()
        }
      },
      'weldFormData.abrasivesCode': {
        immediate: false,
        async handler(newVal, oldVal) {
          console.log('abrasivesCode:', newVal)
          //获取治具上序列号的绑定信息
          this.getAbrasivesBindNum(newVal)
          await this.report()
        }
      }
      // 'weldFormData.tcoLot1': {
      //   immediate: false,
      //   async handler(newVal, oldVal) {
      //     if (newVal.length == 164) {
      //       console.log('tcoLot1', newVal.length)
      //     }
      //   }
      // }
    },
    data() {
      return {
        verifyRule: [],
        lastScanStr: undefined,
        weldFormData: {
          orderId: '',
          isTcoLotCheck: false,
          materialCode: '',
          plannedQuantity: null,
          materialProductionCode: '',
          abrasivesCode: '',
          weldQuantity: null,
          tcoLot1: '',
          tcoLot2: '',
          tcoLot3: '',
          firmType: ''
        },
        tcoLotName1: 'TCO LOT1',
        tcoLotName2: 'TCO LOT2',
        tcoLotName3: 'TCO LOT3',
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
        weldRules: {
          // orderId: [{required: true, message: '订单不能为空', trigger: 'change'}],
          orderId: [
            { required: true, message: '订单不能为空', trigger: 'change' }
          ],
          materialCode: [
            { required: true, message: '料号不能为空', trigger: 'change' }
          ],
          plannedQuantity: [
            { required: true, message: '生产数量不能为空', trigger: 'change' }
          ],
          tcoLot1: [
            {
              required: true,
              message: '不能为空',
              trigger: 'change'
            }
          ],

          tcoLot2: [
            {
              required: true,
              message: '不能为空',
              trigger: 'change'
            }
          ],

          tcoLot3: [
            {
              required: true,
              message: '不能为空',
              trigger: 'change'
            }
          ],
          weldQuantity: [
            { required: true, message: '报工数量不能为空', trigger: 'change' }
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
        reporting: false,
        codeDsb: true,
        TCOLOTDsb1: false,
        TCOLOTDsb2: false,
        TCOLOTDsb3: false,
        batchNum: 0,
        materialData: {},
        dialogVisibleBatch: false,
        batchFormConfig: [
          {
            label: '原批次',
            itemType: 'input',
            prop: 'oldBatchValue',
            placeholder: '原批次',
            disabled: true
          },
          {
            label: '更换批次',
            itemType: 'input',
            prop: 'newBatchValue',
            placeholder: '更换批次'
          }
        ],
        batchFormData: {
          equipment: '',
          materialCode: '',
          newBatchValue: '',
          oldBatchValue: '',
          type: 1
        },
        batchRules: {
          newBatchValue: [
            { required: true, message: '更改批次不能为空', trigger: 'change' }
          ]
        },
        cuFormConfig: [],

        cuFormData: {
          cu1: '',
          cu2: '',
          cu3: '',
          cu4: '',
          cu5: '',
          cu6: '',
          cu7: ''
        }
      }
    },

    mounted() {
      this.initVerifyRule()
      scan.sub('', [], (str) => {
        if (this.startReport && !this.reporting && str) {
          if (this.lastScanStr && this.lastScanStr === str) {
            this.$message({
              type: 'warning',
              dangerouslyUseHTMLString: true,
              message: '<h1>请勿重复扫码</h1>'
            })
          } else {
            this.lastScanStr = str
            if (str.indexOf('HJ') != -1) {
              if (this.weldFormData.abrasivesCode != '') {
                let data = {
                  gaugeCode: this.weldFormData.abrasivesCode
                }
                getGaugeUsed(data).then((res) => {
                  console.log(str)
                  console.log(res)
                  if (res.data.useCount < res.data.upperLimit) {
                    this.$confirm(
                      '上个序列号不足' + res.data.upperLimit + '个',
                      '提示',
                      {
                        confirmButtonText: '清料',
                        cancelButtonText: '补扫',
                        type: 'warning'
                      }
                    )
                      .then(() => {
                        console.log('清料')
                        this.weldFormData.abrasivesCode = str
                      })
                      .catch(() => {
                        console.log('补扫')
                      })
                  } else {
                    this.weldFormData.abrasivesCode = str
                  }
                })
              } else {
                this.weldFormData.abrasivesCode = str
              }
            } else {
              this.weldFormData.materialProductionCode = str
            }
          }
        } else if (str.length >= 39) {
          if (this.batchNum == 2) {
            if (this.weldFormData.tcoLot1 == '') {
              this.weldFormData.tcoLot1 = str
                .replace(/\s+/g, '')
                .substring(33, 39)
            } else {
              this.weldFormData.tcoLot2 = str
                .replace(/\s+/g, '')
                .substring(33, 39)
            }
          } else if (this.batchNum == 3) {
            if (this.weldFormData.tcoLot1 == '') {
              this.weldFormData.tcoLot1 = str
                .replace(/\s+/g, '')
                .substring(33, 39)
            } else if (this.weldFormData.tcoLot2 == '') {
              this.weldFormData.tcoLot2 = str
                .replace(/\s+/g, '')
                .substring(33, 39)
            } else {
              this.weldFormData.tcoLot3 = str
                .replace(/\s+/g, '')
                .substring(33, 39)
            }
          } else {
            this.weldFormData.tcoLot1 = str
              .replace(/\s+/g, '')
              .substring(33, 39)
          }
        }
      })
    },
    beforeDestroy() {
      scan.unSub()
    },
    methods: {
      tcolotChange() {
        let str = JSON.parse(JSON.stringify(this.weldFormData.tcoLot1)).replace(
          /\s+/g,
          ''
        )
        console.log(str)
        if (str.length >= 39) {
          this.weldFormData.tcoLot1 = str.substring(33, 39)
        }
      },
      initVerifyRule() {
        allVerifyRule().then((res) => {
          console.log(res.data)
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

      stopReport() {
        this.$confirm('确定结束报工吗？', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        })
          .then(() => {
            this.startReport = false
            this.TCOLOTDsb1 = false
            this.TCOLOTDsb2 = false
            this.TCOLOTDsb3 = false
            // this.resetData()
          })
          .catch(() => {})
      },
      beginReport() {
        this.$refs.weldForm.validate((valid) => {
          if (!this.codeDsb) {
            if (!this.weldFormData.firmType) {
              return this.$message.error('请选择TCO厂商')
            } else {
              let materialCode = this.weldFormData.materialCode
              this.verifyRule.forEach((i) => {
                if (materialCode.substring(materialCode.length - 4) == i.type) {
                  if (i.flag.length < 4) {
                    i.flag = i.flag + this.weldFormData.firmType
                  } else {
                    i.flag = i.flag.substring(0, 3) + this.weldFormData.firmType
                  }
                }
              })
            }
          }
          if (valid) {
            if (
              this.weldFormData.weldQuantity ===
              this.weldFormData.plannedQuantity
            ) {
              this.$message.error(' 报工数量已到达订单计划数量！')
              return
            }
            this.TCOLOTDsb1 = true
            this.TCOLOTDsb2 = true
            this.TCOLOTDsb3 = true
            this.startReport = true
            document.getElementById('warningAudioAlarm').pause()
            document.getElementById('warningAudio0').pause()
            document.getElementById('warningAudio1').pause()
            document.getElementById('warningAudio2').pause()
            document.getElementById('warningAudio3').pause()
            document.getElementById('warningAudio4').pause()
            document.getElementById('warningAudio5').pause()
            document.getElementById('warningAudio6').pause()
            document.getElementById('warningAudio7').pause()
            document.getElementById('warningAudio8').pause()
          } else {
            if (!this.weldFormData.orderId) {
              this.$message.error('选择订单编码!')
            }
          }
        })
      },
      verifyMaterial(materialProductionCode, materialCode) {
        // if (materialProductionCode.length < 17) {
        //   return false;
        // }
        // var codeNumber = materialCode.substr(materialCode.length - 4, 4);
        var codeNumber = materialCode.substr(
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
        console.log(this.verifyRule, 'this.verifyRule')
        var verify = this.verifyRule.find((item) => item.type === codeNumber)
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
      },

      async report() {
        if (!this.weldFormData.materialProductionCode) {
          return
        }
        if (!this.weldFormData.abrasivesCode) {
          return
        }
        const rule = /^[A-Za-z0-9]/
        if (!rule.test(this.weldFormData.materialProductionCode)) {
          this.$message.error('治具编码只支持数字和英文！')
          return
        }
        // 订单的产品编码规则注释
        this.verifyMaterial(
          this.weldFormData.materialProductionCode,
          this.weldFormData.materialCode
        )
        console.log(
          '订单的产品编码规则注释' +
            !this.verifyMaterial(
              this.weldFormData.materialProductionCode,
              this.weldFormData.materialCode
            )
        )
        if (
          !this.verifyMaterial(
            this.weldFormData.materialProductionCode,
            this.weldFormData.materialCode
          )
        ) {
          return this.$baseMessage(
            '订单的产品编码与二维码不匹配,请检查选择的生产订单!',
            'error'
          )
        }
        this.reporting = true
        let params = {
          materialProductionCode: this.weldFormData.materialProductionCode,
          abrasivesCode: this.weldFormData.abrasivesCode,
          materialCode: this.weldFormData.materialCode,
          orderId: this.weldFormData.orderId,
          isTcoLotCheck: this.weldFormData.isTcoLotCheck,
          equipmentId: this.equipmentId,
          tcoLot1: this.weldFormData.tcoLot1,
          tcoLot2: this.weldFormData.tcoLot2,
          tcoLot3: this.weldFormData.tcoLot3
        }
        console.log('params', params)
        let result = Object.assign(params, this.cuFormData)
        await weldReport(result)
          .then((res) => {
            this.successReportId = res.data.reportId
            this.weldFormData.materialProductionCode = ''
            // this.weldFormData.abrasivesCode = ''
            this.lastScanStr = undefined
            this.weldFormData.weldQuantity = this.weldFormData.weldQuantity + 1
            this.soundSelect(res.data.voiceNumber)
            this.$message.success('报工成功')
          })
          .catch((err) => {
            this.weldFormData.materialProductionCode = ''
            // this.weldFormData.abrasivesCode = ''
            this.lastScanStr = undefined
            document.getElementById('warningAudioAlarm').play()
            if (err.code == '99990099') {
              Vue.swal({
                title: err.message,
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
                confirmButtonText: '切换'
              }).then((result) => {
                console.log('切换')
                let index1 = err.message.indexOf('[')
                let index2 = err.message.indexOf(']')
                this.batchFormData.oldBatchValue = err.message.substring(
                  index1 + 1,
                  index2
                )

                this.batchFormData.equipment = this.equipmentId
                this.batchFormData.materialCode = this.weldFormData.materialCode
                if (
                  this.batchFormData.oldBatchValue == this.weldFormData.tcoLot1
                ) {
                  this.batchFormData.type = 1
                }
                if (
                  this.batchFormData.oldBatchValue == this.weldFormData.tcoLot2
                ) {
                  this.batchFormData.type = 2
                }
                if (
                  this.batchFormData.oldBatchValue == this.weldFormData.tcoLot3
                ) {
                  this.batchFormData.type = 3
                }
                this.dialogVisibleBatch = true
                console.log(this.batchFormData.type)
              })
            }
          })
          .finally((a) => {
            this.reporting = false
          })
      },
      monitorProductionCode() {},
      monitorAbrasives() {},
      resetData() {
        this.$refs.weldForm.$refs.customForm.resetFields()
        this.successReportId = ''
        this.lastScanStr = undefined
        this.reporting = false
      },
      searchChange(data) {
        let obj = {
          materialCode: data.materialCode
        }
        getMaterialByCode(obj).then((res) => {
          this.cuFormConfig = [{ itemType: 'title', value: '前制程Cu标签' }]
          for (let i = 0; i < res.data.cuNum; i++) {
            this.cuFormConfig.push({
              label: 'Cu' + (i + 1),
              itemType: 'input',
              prop: 'cu' + (i + 1),
              placeholder: '请输入',
              disabled: this.startReport
            })
          }
        })
        getPassingNumber({
          equipmentId: this.equipmentId,
          orderId: data.orderId
        }).then((res) => {
          console.log(
            'orderInfo：',
            data,
            res.data,
            data.materialCode.substring(data.materialCode.length - 4)
          )
          this.weldFormData.orderId = data.orderId
          this.weldFormData.plannedQuantity = data.plannedQuantity
          this.weldFormData.materialCode = data.materialCode
          this.weldFormData.weldQuantity = res.data

          if (
            data.materialCode.substring(data.materialCode.length - 4) == 2821 ||
            data.materialCode.substring(data.materialCode.length - 4) == 5510 ||
            data.materialCode.substring(data.materialCode.length - 4) == 2763 ||
            data.materialCode.substring(data.materialCode.length - 4) == 2796
          ) {
            this.codeDsb = false
          } else {
            this.codeDsb = true
            this.weldFormData.firmType = ''
          }

          let param = {
            materialCode: data.materialCode,
            equipment: this.equipmentId
          }
          getMaterialBatch(param).then((j) => {
            this.materialData = j.data
            this.batchNum = this.materialData.batchNum
            if (this.materialData.batch1Name) {
              this.tcoLotName1 = this.materialData.batch1Name
              if (
                this.materialData.batch1Value &&
                this.weldFormData.isTcoLotCheck
              ) {
                this.weldFormData.tcoLot1 = this.materialData.batch1Value
                this.TCOLOTDsb1 = true
              }
            }
            if (this.materialData.batch2Name) {
              this.tcoLotName2 = this.materialData.batch2Name
              if (
                this.materialData.batch2Value &&
                this.weldFormData.isTcoLotCheck
              ) {
                this.weldFormData.tcoLot2 = this.materialData.batch2Value
                this.TCOLOTDsb2 = true
              }
            }
            if (this.materialData.batch3Name) {
              this.tcoLotName3 = this.materialData.batch3Name
              if (
                this.materialData.batch3Value &&
                this.weldFormData.isTcoLotCheck
              ) {
                this.weldFormData.tcoLot3 = this.materialData.batch3Value
                this.TCOLOTDsb3 = true
              }
            }
          })
        })
      },
      getAbrasivesBindNum(gaugeCode) {
        getGaugeBindNum({
          gaugeCode: gaugeCode
        }).then((res) => {
          console.log('gaugeCode：', gaugeCode, res.data)
          this.soundSelect(res.data)
        })
      },
      onEditBatch() {
        console.log(this.batchFormData)
        if (!this.batchFormData.newBatchValue) {
          return this.$message.error('请输入更换批次！')
        }
        let data = this.batchFormData
        data.productionLineId = this.productionLineId
        switchTcoLot(data).then((res) => {
          this.$message.success('更换成功！')
          if (this.batchFormData.type == 1) {
            this.weldFormData.tcoLot1 = this.batchFormData.newBatchValue
          }
          if (this.batchFormData.type == 2) {
            this.weldFormData.tcoLot2 = this.batchFormData.newBatchValue
          }
          if (this.batchFormData.type == 3) {
            this.weldFormData.tcoLot3 = this.batchFormData.newBatchValue
          }
          this.dialogVisibleBatch = false
        })
      },
      soundSelect(num) {
        switch (num) {
          case 0:
            document.getElementById('warningAudio0').play()
            break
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
          default:
            document.getElementById('warningAudio1').play()
            break
        }
      },
      emptyCode() {
        this.weldFormData.abrasivesCode = ''
        this.lastScanStr = undefined
      }
    }
  }
</script>

<style scoped></style>
