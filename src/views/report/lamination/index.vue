<template>
  <div class="common-container">
    <custom-form
      ref="weldForm"
      label-width="100px"
      :form-config="weldFormConfig"
      :model="weldFormData"
      label-position="right"
      footer-align="center"
    >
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
      <template #footer>
        <el-button :disabled="startReport" @click="beginReport">
          开始报工
        </el-button>
        <el-button :disabled="!startReport" @click="stopReport">
          结束报工
        </el-button>
      </template>
    </custom-form>
  </div>
</template>
<script>
  import { mapGetters } from 'vuex'
  import Vue from 'vue'
  import scan from '@/utils/scan'
  import { weldReport } from '@/api/report/report'
  import { pressFitReport } from '@/api/report/lamination'
  export default {
    computed: {
      ...mapGetters({
        equipmentId: 'user/equipmentId',
        equipmentName: 'user/equipmentName',
        productionLineName: 'user/productionLineName',
        productionLineId: 'user/productionLineId'
      }),
      weldFormConfig() {
        return [
          { itemType: 'title', value: '压合报工' },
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
    },
    data() {
      return {
        weldFormData: {
          materialProductionCode: '',
          weldQuantity: null
        },
        startReport: false,
        reporting: false
      }
    },
    watch: {
      'weldFormData.materialProductionCode': {
        immediate: false,
        async handler(newVal, oldVal) {
          console.log('materialProductionCode:', newVal)
          await this.report()
        }
      }
    },
    mounted() {
      scan.sub('', [], (str) => {
        console.log(str)
        if (this.startReport && !this.reporting && str) {
          if (this.lastScanStr && this.lastScanStr === str) {
            this.$message({
              type: 'warning',
              dangerouslyUseHTMLString: true,
              message: '<h1>请勿重复扫码</h1>'
            })
          } else {
            this.lastScanStr = str
            this.weldFormData.materialProductionCode = str
          }
        }
      })
    },
    beforeDestroy() {
      scan.unSub()
    },
    methods: {
      beginReport() {
        this.startReport = true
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
      async report() {
        if (!this.weldFormData.materialProductionCode) {
          return
        }
        let params = {
          equipmentId: this.equipmentId,
          materialProductionCode: this.weldFormData.materialProductionCode,
          reportType: '1008',
          result: 1
        }
        await pressFitReport(params).then((res) => {
          this.weldFormData.weldQuantity = this.weldFormData.weldQuantity + 1
          this.$message.success('报工成功')
        })
      },
      resetData() {
        this.$refs.weldForm.$refs.customForm.resetFields()
        this.lastScanStr = undefined
        this.reporting = false
      }
    }
  }
</script>
