<template>
  <div class="common-container">
    <div class="laser_title">
      <h2>扫码报工</h2>
    </div>
    <custom-form
      ref="weldForm"
      label-width="100px"
      :form-config="codeRepaintFormData"
      :rules="weldRules"
      :model="codeRepaintData"
      :header="true"
      label-position="right"
      footer-align="center"
    >
      <template #materialCode>
        <filter-select
          v-model="codeRepaintData.materialCode"
          :options="materialList"
          option-label="code"
          option-value="code"
          :disabled="startReport"
          @change="materialCodeChang"
        ></filter-select>
      </template>
      <template #customId>
        <filter-select
          v-model="codeRepaintData.customId"
          :options="customList"
          option-label="customId"
          option-value="value"
        ></filter-select>
      </template>
      <template #footer>
        <div style="margin-left: -180px">
          <el-button :disabled="startReport" @click="beginReport">
            开始报工
          </el-button>
          <el-button :disabled="!startReport" @click="stopReport">
            结束报工
          </el-button>
        </div>
      </template>
    </custom-form>
  </div>
</template>

<script>
  import { queryAll } from '@/api/material/material'
  import { repaint, count } from '@/api/scanCode'
  import FilterSelect from '@/components/FilterSelect'
  import { getByMaterialCode } from '@/api/codeRules'
  import { queryAllCustomids } from '@/api/custom'
  import scan from '@/utils/scan'
  export default {
    components: { FilterSelect },
    computed: {
      codeRepaintFormData() {
        return [
          {
            label: '物料编码',
            itemType: 'input',
            prop: 'materialCode',
            hasSlot: true
          },
          {
            label: '箱号',
            itemType: 'input',
            prop: 'packageCode',
            placeholder: '请扫码',
            disabled: this.startReport
          },
          {
            label: '满箱数',
            itemType: 'input',
            prop: 'packageCapacity',
            type: 'int',
            placeholder: '请输入',
            disabled: this.startReport
          },
          {
            label: '产品序列号',
            itemType: 'input',
            prop: 'materialProductionCode',
            disabled: true
          },
          {
            label: '已报工数量',
            itemType: 'input',
            prop: 'alreadyNub',
            disabled: true
          },
          {
            itemType: 'datePicker',
            type: 'date',
            prop: 'packageTime',
            label: '包装时间',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          },
          {
            itemType: 'select',
            prop: 'customId',
            label: '客户编码',
            hasSlot: true
          }
        ]
      }
    },
    watch: {
      'codeRepaintData.materialProductionCode': {
        immediate: false,
        async handler(newVal) {
          await this.report()
        }
      },
      'codeRepaintData.packageCode': {
        immediate: false,
        async handler(newVal) {
          await this.getCount()
        }
      }
    },
    data() {
      return {
        lastScanStr: undefined,
        verify: {},
        codeRepaintData: {
          materialCode: '',
          materialProductionCode: '',
          packageCode: '',
          packageCapacity: 0,
          alreadyNub: 0,
          packageTime: '',
          customId: ''
        },
        digit: '',
        customList: [],
        startReport: false,
        reporting: false,
        materialList: [],
        weldRules: {
          materialCode: [
            { required: true, message: '物料编码不能为空', trigger: 'change' }
          ],
          packageCode: [
            { required: true, message: '箱号不能为空', trigger: 'change' }
          ],
          packageCapacity: [
            { required: true, message: '满箱数不能为空', trigger: 'change' }
          ]
        }
      }
    },
    mounted() {
      this.initMaterialList()
      this.getCustom()
      scan.sub('', [], (str) => {
        if (this.startReport && !this.reporting && str) {
          if (this.lastScanStr && this.lastScanStr === str) {
            this.$message({
              type: 'warning',
              dangerouslyUseHTMLString: true,
              message: '<h1>请勿重复扫码</h1>'
            })
          } else {
            if (this.startReport) {
              console.log(str, str.length, this.digit)
              if (str.length == this.digit) {
                this.lastScanStr = str
                this.codeRepaintData.materialProductionCode = str
              } else {
                this.$message({
                  type: 'warning',
                  dangerouslyUseHTMLString: true,
                  message: '<h1>序列号位数与编码规则不匹配，请检查序列号</h1>'
                })
              }
            } else {
              this.lastScanStr = str
              this.codeRepaintData.packageCode = str
            }
          }
        }
      })
    },
    beforeDestroy() {
      scan.unSub()
    },
    methods: {
      getCustom() {
        queryAllCustomids().then((res) => {
          this.customList = res.data.map((item) => {
            return {
              label: item.customId,
              value: item.customId
            }
          })
        })
      },
      getCount() {
        if (!this.codeRepaintData.packageCode) {
          return (this.codeRepaintData.alreadyNub = 0)
        }
        let data = {
          packageCode: this.codeRepaintData.packageCode,
          pageIndex: 1,
          pageSize: 10
        }
        count(data).then((res) => {
          this.codeRepaintData.alreadyNub = res.data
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
        if (!this.codeRepaintData.materialCode) {
          return this.$message.error('选择物料编码!')
        }
        if (!this.verify) {
          return this.$baseMessage(
            '该物料编码对应序列号编码规则不存在，请先至基础资料管理维护序列号编码规则!',
            'error'
          )
        }
        this.startReport = true
      },
      //开始
      async report() {
        let result = true
        //初始化
        if (!this.codeRepaintData.materialProductionCode) {
          return
        }
        if (
          !this.verifyMaterial(
            this.codeRepaintData.materialProductionCode,
            this.codeRepaintData.materialCode
          )
        ) {
          return this.$baseMessage(
            '本次扫描序列号与编码规则不匹配，请先检查本次扫码序列号!',
            'error'
          )
        }
        this.reporting = true
        let data = {
          materialCode: this.codeRepaintData.materialCode,
          materialProductionCode: this.codeRepaintData.materialProductionCode,
          packageCode: this.codeRepaintData.packageCode,
          packageTime: this.codeRepaintData.packageTime,
          customId: this.codeRepaintData.customId,
          packageCapacity: Number(this.codeRepaintData.packageCapacity)
        }
        repaint(data)
          .then((res) => {
            if (res.success) {
              this.$message.success('报工成功')
              this.codeRepaintData.alreadyNub += 1
            }
          })
          .catch(() => {
            this.lastScanStr = undefined
          })
          .finally(() => {
            this.reporting = false
          })
      },
      resetData() {
        this.$refs.weldForm.$refs.customForm.resetFields()
        this.lastScanStr = undefined
        this.reporting = false
      },
      initMaterialList() {
        queryAll().then((res) => {
          this.materialList = res.data
        })
      },
      materialCodeChang(val) {
        let obj = {
          materialCode: val
        }
        getByMaterialCode(obj).then((res) => {
          this.verify = {}
          if (!res.data) {
            return this.$baseMessage(
              '该物料编码对应序列号编码规则不存在，请先至基础资料管理维护序列号编码规则!',
              'error'
            )
          } else {
            this.verify.flag = res.data.rule
            this.verify.index = res.data.codeIndex
            this.digit = res.data.digit
          }
        })
      },
      verifyMaterial(materialProductionCode, materialCode) {
        var codeNumber = materialCode.substr(
          materialCode.length - 4,
          materialCode.length
        )
        console.log('get codeNum:' + codeNumber)
        console.log('get verify:', this.verify)
        if (codeNumber === undefined) {
          return false
        }
        if (this.verify === undefined || this.verify === null) {
          return false
        }
        console.log(
          'index before: ' + materialProductionCode.indexOf(this.verify.flag)
        )

        console.log('index after: ' + this.verify.index)
        return (
          materialProductionCode.indexOf(this.verify.flag) === this.verify.index
        )
      }
    }
  }
</script>

<style scoped>
  .laser_title {
    margin-top: -15px;
  }
</style>
