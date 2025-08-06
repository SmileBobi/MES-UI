<template>
  <div>
    <el-button
      @click="print"
      type="primary"
      :disabled="printDisable"
      style="margin-left: 10px"
    >
      打印
    </el-button>
  </div>
</template>

<script>
  import { feedingPrintRecordAdd } from '@/api/tcoRetrospect/feeding/feeding'
  import { preview } from '@/plugins/printer'
  export default {
    name: 'Printer',
    props: {
      printType: { type: String, required: true },
      printData: Object,
      printDisable: { type: Boolean, default: false },
      isEditPrintNum: { type: Boolean, default: false },
      editPrintNumToDefalut: Number,
      isShow: { type: Boolean, required: false }
    },
    data() {
      return {
        printNum: 1,
        dialogVisible: false,
        printDate: '',
        printConfig: {
          feeding: {
            pageName: '包装箱号标签',
            pageWidth: '35mm',
            pageHeight: '25mm',
            templates: [
              {
                type: 'barcode',
                top: 0,
                left: 30,
                width: '18mm',
                height: '18mm',
                barcodeType: 'QRCode',
                value: '{qrCode}',
                params: ['qrCode']
              },
              {
                type: 'text',
                top: '16mm',
                left: 0.5,
                width: '30mm',
                height: '5mm',
                value: '{qrCode}',
                params: ['qrCode'],
                style: { showBarText: 2, alignJustify: 'center', fontSize: 4 }
              }
            ]
          }
        }
      }
    },
    watch: {
      printData() {
        this.printDate = this.printData.today
      }
    },
    mounted() {
      console.log(this.printData)
      if (this.isEditPrintNum === true) {
        this.printNum = this.editPrintNumToDefalut
      }
    },
    methods: {
      getPrintConfig() {
        let printConfig = this.printConfig[this.printType]
        if (!printConfig) {
          console.error('没有配置打印模板')
          return
        }
        return printConfig
      },
      showPrintDialog() {
        // this.$emit('close')
        this.dialogVisible = true
      },
      async print() {
        let printDataList = []
        if (this.printData.count > this.printData.residuePrintQuantity) {
          return this.$message.warning('数量不能大于剩余可打印数量！')
        }
        for (let i = 0; i < this.printNum; i++) {
          let printData = _.cloneDeep(this.printData)
          console.log(printData)
          if (this.printDate && this.printDate1 !== '') {
            printData.qrCode = this.printDate
          }
          printDataList.push(printData)
        }
        if (this.$parent.beforePrint) {
          await this.$parent.beforePrint(printDataList, this.printNum)
        }
        if (this.$parent.$parent.$parent.$parent.printBeforeToDo) {
          await this.$parent.$parent.$parent.$parent.printBeforeToDo(
            printDataList
          )
        } else {
          let params = this.printData
          console.log()
          await feedingPrintRecordAdd(params).then((res) => {
            if (res.data) {
              printDataList[0].qrCode = res.data.qrCode
              this.$parent.$parent.$refs.pageRef.query(
                this.$parent.$parent.$refs.pageRef.queryFormData
              )
              this.$parent.$parent.dialogVisiblePrint = false
            }
          })
        }

        preview(this.getPrintConfig(), printDataList)
      }
    }
  }
</script>

<style scoped></style>
