<template>
  <div class="common-container">
    <custom-form :form-config="formConfig"
                 :model="formData"
                 :column="3"
                 :submit-text="false"
                 :reset-text="false"
                 @change="formChange">
      <template #actions>
        <printer print-type="factoryLabel" :print-data="printData" :print-disable="printDisable"/>
      </template>
    </custom-form>
  </div>
</template>

<script>
import {getDetail} from "@/api/customMaterialComparison"
import Printer from '@/components/Printer'
import {pageQuery} from "@/api/customMaterialComparison"
import dayjs from "dayjs"

export default {
  components: {Printer},
  name: "FactoryLabelPrint",
  data() {
    return {
      selectKey: '',
      oldCustomId: '',
      oldFactoryMaterialNumber: '',
      selectedPrinter: '',
      printerList: [],
      printNum: 1,
      factoryMaterialList: [],
      customMaterialComparisonNumber: '',
      formData: {
        customId: '',
        factoryMaterialNumber: '',
        customMaterialNumber: '',
        quantity: undefined
      }
    }
  },
  computed: {
    printDisable() {
      if (!this.formData) {
        return true
      }
      if (this.formData.customId && this.formData.factoryMaterialNumber && this.formData.customMaterialNumber && this.formData.quantity) {
        return false
      }
      return true
    },
    formConfig() {
      return [
        {itemType: 'select', prop: 'customId', placeholder: '选择客户', enum: 'CUSTOM'},
        {
          itemType: 'select',
          prop: 'factoryMaterialNumber',
          placeholder: '选择场内料号',
          key: this.selectKey,
          options: this.factoryMaterialList,
          filterable: true
        },
        {itemType: 'input', prop: 'customMaterialNumber', placeholder: '客户料号', disabled: true},
        {itemType: 'input', prop: 'quantity', placeholder: '数量', type: 'input'}
      ]
    },
    printData() {
      return {
        customId: this.formData.customId,
        factoryMaterialNumber: this.formData.factoryMaterialNumber,
        customMaterialNumber: this.formData.customMaterialNumber,
        quantity: this.formData.quantity,
        today: dayjs().format('YYYY-MM-DD'),
        barcodeValue: this.customMaterialComparisonNumber + '+' + this.formData.quantity
      }
    }
  },
  methods: {
    formChange() {
      // 判断客户和场内料号是否发生改变
      let customId = this.formData.customId
      let factoryMaterialNumber = this.formData.factoryMaterialNumber
      // 判断客户信息
      if (!customId || customId === '') {
        return
      }
      if (customId === this.oldCustomId) {
        return
      }
      // 如果客户信息发生变化，初始化厂内料号列表
      this.initQueryOptions()
      // 判断厂内料号信息
      if (!factoryMaterialNumber || factoryMaterialNumber === '') {
        return
      }
      if (factoryMaterialNumber === this.oldFactoryMaterialNumber) {
        return
      }
      // 查询客户料号
      let params = {
        customId: customId,
        factoryMaterialNumber: factoryMaterialNumber
      }
      getDetail(params)
        .then(res => {
          let detail = res.data
          console.log('detail', detail)
          if (detail && detail.customMaterialNumber) {
            this.formData.customMaterialNumber = detail.customMaterialNumber
            this.customMaterialComparisonNumber = detail.serialNumber
          } else {
            this.formData.customMaterialNumber = ''
            this.customMaterialComparisonNumber = ''
          }
          this.oldCustomId = customId
          this.oldFactoryMaterialNumber = factoryMaterialNumber
        })
    },
    initQueryOptions() {
      let data = {
        pageIndex: 1,
        pageSize: 200,
        customId: this.formData.customId
      }
      pageQuery(data)
        .then(res => {
          this.factoryMaterialList = res.data.data.map(item => {
            return {
              label: item.factoryMaterialNumber,
              value: item.factoryMaterialNumber
            }
          })
          this.selectKey = 'hhhh'
        })
    }
  },
  mounted() {

  },
  beforeDestroy() {
  }
}
</script>

<style scoped lang="scss">
</style>
