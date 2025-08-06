<template>
  <div class="common-container">
    <div class="laser_title">
      <h2>擦码重绘</h2>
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
          @change="materialCodeChange"
        ></filter-select>
      </template>
      <template #workProcedureCode>
        <filter-select
          v-model="codeRepaintData.workProcedureCode"
          :options="procedureList"
          option-label="name"
          option-value="code"
          @change="workProcedureCodeChange"
        ></filter-select>
      </template>
      <template #footer>
        <div></div>
      </template>
    </custom-form>
    <custom-form
      ref="weldForm1"
      label-width="100px"
      :form-config="codeRepaintFormData1"
      :rules="weldRules"
      :model="codeRepaintData1"
      :header="true"
      label-position="right"
      footer-align="center"
    >
      <template #footer>
        <div style="margin-left: -180px">
          <el-button :disabled="startReport" @click="beginReport">
            开始
          </el-button>
          <el-button :disabled="!startReport" @click="stopReport">
            结束
          </el-button>
          <el-button @click="empty()">清空数据</el-button>
        </div>
      </template>
    </custom-form>
  </div>
</template>

<script>
  import { queryAll } from '@/api/material/material'
  import { queryByMaterialCode, repaint, repaintCheck } from '@/api/codeRepaint'
  import FilterSelect from '@/components/FilterSelect'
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
            label: '保留至工序',
            itemType: 'input',
            prop: 'workProcedureCode',
            hasSlot: true
          }
        ]
      },
      codeRepaintFormData1() {
        return [
          {
            label: '原序列号',
            itemType: 'input',
            prop: 'oldProductionCode',
            disabled: true
          },
          {
            label: '重喷序列号',
            itemType: 'input',
            prop: 'newProductionCode',
            disabled: true
          }
        ]
      }
    },
    watch: {
      'codeRepaintData1.oldProductionCode': {
        immediate: false,
        async handler(newVal) {
          console.log('materialProductionCode:', newVal)

          await this.report()
        }
      },
      'codeRepaintData1.newProductionCode': {
        immediate: false,
        async handler(newVal) {
          await this.report()
        }
      }
    },
    data() {
      return {
        aaa: 1,
        lastScanStr: undefined,
        codeRepaintData: {
          materialCode: '',
          workProcedureCode: ''
        },
        codeRepaintData1: {
          oldProductionCode: '',
          newProductionCode: ''
        },
        workProcedureCodeList: [],
        successReportId: '',
        startReport: false,
        reporting: false,
        errorCode: '',
        changeStr: '',
        materialList: [],
        procedureList: [],
        weldRules: {
          materialCode: [
            { required: true, message: '物料编码不能为空', trigger: 'change' }
          ],
          workProcedureCode: [
            { required: true, message: '工序不能为空', trigger: 'change' }
          ]
        }
      }
    },
    mounted() {
      this.initMaterialList()
      scan.sub('', [], (str) => {
        if (this.startReport && !this.reporting && str) {
          if (this.lastScanStr && this.lastScanStr === str) {
            this.$message({
              type: 'warning',
              dangerouslyUseHTMLString: true,
              message: '<h1>请勿重复扫码</h1>'
            })
          } else {
            if (!this.codeRepaintData1.oldProductionCode) {
              this.getRepaintCheck(str)
            } else if (!this.codeRepaintData1.newProductionCode) {
              this.codeRepaintData1.newProductionCode = str
            }
          }
        }
      })
    },
    beforeDestroy() {
      scan.unSub()
    },
    methods: {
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
        if (!this.codeRepaintData.workProcedureCode) {
          return this.$message.error('选择保留至工序!')
        }
        this.startReport = true
      },
      //开始
      async report() {
        let result = true
        //初始化
        if (
          !this.codeRepaintData1.oldProductionCode ||
          !this.codeRepaintData1.newProductionCode
        ) {
          return
        }
        console.log('111')
        this.reporting = true
        let data = {
          materialCode: this.codeRepaintData.materialCode,
          workProcedureCodeList: this.workProcedureCodeList,
          oldProductionCode: this.codeRepaintData1.oldProductionCode,
          newProductionCode: this.codeRepaintData1.newProductionCode
        }
        repaint(data)
          .then((res) => {
            if (res.success) {
              this.$message.success('重绘成功')
              this.$refs.weldForm1.$refs.customForm.resetFields()
            }
          })
          .catch(() => {
            this.$refs.weldForm1.$refs.customForm.resetFields()
            this.lastScanStr = undefined
          })
          .finally(() => {
            this.reporting = false
          })
      },
      resetData() {
        this.$refs.weldForm.$refs.customForm.resetFields()
        this.$refs.weldForm1.$refs.customForm.resetFields()
        this.lastScanStr = undefined
        this.reporting = false
      },
      initMaterialList() {
        queryAll().then((res) => {
          this.materialList = res.data
        })
      },
      initProcedureList(code) {
        let data = {
          materialCode: code
        }
        queryByMaterialCode(data).then((res) => {
          this.procedureList = res.data
        })
      },
      materialCodeChange(data) {
        this.codeRepaintData.workProcedureCode = ''
        this.initProcedureList(data)
      },
      workProcedureCodeChange(code) {
        this.workProcedureCodeList = []
        for (let i = 0; i < this.procedureList.length; i++) {
          this.workProcedureCodeList.push(this.procedureList[i].code)
          if (this.procedureList[i].code == code) {
            return console.log(this.workProcedureCodeList)
          }
        }
      },
      getRepaintCheck(str) {
        let data = {
          materialCode: this.codeRepaintData.materialCode,
          oldProductionCode: str
        }
        repaintCheck(data).then((res) => {
          this.codeRepaintData1.oldProductionCode = str
        })
      },
      empty() {
        // console.log(this.$refs.weldForm.$refs.customForm)
        this.$refs.weldForm1.$refs.customForm.resetFields()
      }
    }
  }
</script>

<style scoped>
  .laser_title {
    margin-top: -15px;
  }
</style>
