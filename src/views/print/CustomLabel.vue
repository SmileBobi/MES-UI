<template>
  <div class="common-container">
    <div style="display: inline-flex;width: 100%">
      <el-input id="scanInput" style="width: 20%" v-model="customMaterialComparisonNumber" @change="initCustomMaterialData" placeholder="扫描厂内码"/>
      <el-input-number :min="1" style="margin-left: 3%;width: 20%" v-model="quantity" placeholder="QTY"/>
      <el-select style="margin-left: 3%;width: 20%" v-model="labelType" placeholder="类别选择" @change="handleLabelTypeSelected">
        <el-option v-for="item in labelTypeList"
                   :key="item.value"
                   :label="item.label"
                   :value="item.value"></el-option>
      </el-select>
      <printer style="margin-left: 3%; width: 20%" :print-type="printType" :print-data="printData" @before-print="beforePrint"/>
    </div>
  </div>
</template>

<script>
import Printer from '@/components/Printer'
import scan from "@/utils/scan"
import {getBySerialNumber} from "@/api/customMaterialComparison"
import {detail, batchNextSeq} from "@/api/customLabel"
import dayjs from "dayjs"
import ItemInput from '@/components/Form/item/input'

export default {
  components: {Printer, ItemInput},
  name: "CustomLabel",
  data() {
    return {
      customMaterialComparison: {},
      customLabel: {},
      customMaterialComparisonNumber: '',
      quantity: undefined,
      labelType: '',
    }
  },
  computed: {
    labelTypeList() {
      return this.$enum.getEnumList('CUSTOM_LABEL_TYPE')
    },
    printType() {
      if (this.customMaterialComparison.customId && this.labelType) {
        return this.customMaterialComparison.customId + this.labelType
      }
      return ''
    },
    printData() {
      return {
        customId: this.customMaterialComparison.customId,
        batch: this.customLabel.batch,
        supplierName: this.customLabel.supplierName,
        supplierLot: this.customLabel.supplierLot,
        today: dayjs().format('YYYYMMDD'),
        customMaterialNumber: this.customMaterialComparison.customMaterialNumber,
        quantity: this.quantity,
        specification: this.customMaterialComparison.specification,
        month: dayjs().month() + 1
      }
    }
  },
  watch: {
    'customMaterialComparison.customId': {
      immediate: true,
      handler(newVal, oldVal) {
        if (newVal !== oldVal) {
          return
        }
        this.initCustomLabelData()
      }
    }
  },
  methods: {
    handleLabelTypeSelected(labelType) {
      this.initCustomLabelData()
    },
    initCustomMaterialData(customMaterialComparisonNumber) {
      let params = {
        serialNumber: customMaterialComparisonNumber
      }
      getBySerialNumber(params)
        .then(res => {
          if (res.data) {
            this.customMaterialComparison = res.data
          } else {
            this.customMaterialComparison = {}
            this.$baseMessage('未配置当前客户物料对照关系', 'error')
          }
        })
    },
    initCustomLabelData() {
      if (!this.labelType || !this.customMaterialComparison.customId) {
        this.customLabel = {}
        return
      }
      let params = {
        customId: this.customMaterialComparison.customId,
        labelType: this.labelType
      }
      detail(params)
        .then(res => {
          if (res.data) {
            this.customLabel = res.data
          } else {
            this.customLabel = {}
            this.$baseMessage('客户标签未配置', 'error')
          }
        })
    },
    async beforePrint(printDataList, printNum) {
      let params = {
        batch: this.printData.batch,
        delta: printNum
      }
      let startIndex = 0
      await batchNextSeq(params)
        .then(res => {
          if (res.data) {
            startIndex = res.data - printNum
          }
          for (let i = 0; i < printNum; i++) {
            let index = (startIndex + i) % 10000
            printDataList[i].snVal = printDataList[i].batch + index.toString().padStart(4, '0')
          }
        })
    }
  },
  mounted() {
    scan.sub('scanInput',[187], (str) => {
      console.log('str', str)
      if (str.indexOf('+') === -1) {
        return
      }
      let strs = str.split('+')
      this.customMaterialComparisonNumber = strs[0]
      this.quantity = strs[1]
      this.initCustomMaterialData(this.customMaterialComparisonNumber)
    })
  },
  beforeDestroy() {
    scan.unSub()
  }
}
</script>

<style scoped>

</style>
