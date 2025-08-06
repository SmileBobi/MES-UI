<template>
  <div class="common-container">
    <div class="laser_title">
      <h2>焊接返工</h2>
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
      <template #replaceDot>
        <el-select
          v-model="replaceDotList"
          placeholder="请选择"
          style="width: 100%"
          multiple
          @change="replaceDotChange"
        >
          <el-option
            v-for="item in digit"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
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
  import { repaint, getOneByMaterialCode } from '@/api/rework'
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
            hasSlot: true,
            disabled: this.startReport
          },
          {
            label: '替换点位',
            itemType: 'input',
            prop: 'replaceDot',
            hasSlot: true,
            placeholder: '请选择'
          },
          {
            label: '替换DC',
            itemType: 'input',
            prop: 'replaceDc',
            placeholder: '请输入'
          },
          {
            label: '产品序列号',
            itemType: 'input',
            prop: 'materialProductionCode',
            disabled: true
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
      }
    },
    data() {
      return {
        lastScanStr: undefined,
        codeRepaintData: {
          materialCode: '',
          materialProductionCode: '',
          replaceDc: '',
          replaceDot: ''
        },
        digit: [],
        replaceDotList: [],
        startReport: false,
        reporting: false,
        materialList: [],
        weldRules: {
          materialCode: [
            { required: true, message: '物料编码不能为空', trigger: 'change' }
          ],
          replaceDc: [
            { required: true, message: '替换DC不能为空', trigger: 'change' }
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
            if (this.startReport) {
              this.lastScanStr = str
              this.codeRepaintData.materialProductionCode = str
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
        console.log(this.codeRepaintData.replaceDot)
        if (!this.codeRepaintData.materialCode) {
          return this.$message.error('选择物料编码!')
        }
        if (!this.codeRepaintData.replaceDot) {
          return this.$message.error('替换点位不能为空!')
        }
        if (!this.codeRepaintData.replaceDc) {
          return this.$message.error('替换DC不能为空!')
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
        this.reporting = true
        let data = {
          materialCode: this.codeRepaintData.materialCode,
          materialProductionCode: this.codeRepaintData.materialProductionCode,
          replaceDc: this.codeRepaintData.replaceDc,
          replaceDot: this.codeRepaintData.replaceDot
        }
        repaint(data)
          .then((res) => {
            if (res.success) {
              this.$message.success('报工成功')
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
        this.digit = []
        let obj = {
          materialCode: val
        }
        getOneByMaterialCode(obj).then((res) => {
          if (!res.data) {
            return this.$baseMessage(
              '该物料编码对应产品批次不存在，请先至基础资料管理维护!',
              'error'
            )
          } else {
            for (let i = 1; i <= Number(res.data.dotNumber); i++) {
              console.log(i)
              this.digit.push({
                label: i,
                value: i
              })
            }
          }
        })
      },
      replaceDotChange(e) {
        let arr = ''
        e.forEach((item) => {
          arr += item + ','
        })
        this.codeRepaintData.replaceDot = arr.substring(0, arr.length - 1)
        console.log(this.codeRepaintData.replaceDot)
      }
    }
  }
</script>

<style scoped>
  .laser_title {
    margin-top: -15px;
  }
</style>
