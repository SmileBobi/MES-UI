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
  import { preview } from '@/plugins/printer'
  export default {
    name: 'Printer',
    props: {
      printType: { type: String, required: true },
      printData: Object,
      printDisable: { type: Boolean, default: false },
      isEditPrintNum: { type: Boolean, default: false },
      editPrintNumToDefalut: Number,
      isShow: { type: Boolean, required: false },
      printTitle: { type: String },
      totalNum: { type: Number, default: 1 },
      singleNum: { type: Number, default: 1 },
      formData: Object
    },
    data() {
      return {
        printNum: 1,
        dialogVisible: false,
        printDate: '',
        printConfig: {
          stickFilm: {
            pageName: '冲Cu打印',
            pageWidth: '58mm',
            pageHeight: '40mm',
            templates: [
              {
                type: 'table',
                top: '1mm',
                left: 0,
                width: '56mm',
                height: '38mm',
                value:
                  '<table style="border: 1px solid;border-collapse: collapse;font-size: 10pt;width: 100%">' +
                  '<tr style="border: 1px solid;border-collapse: collapse;height:8mm">' +
                  '<td colspan="4" style="border: 1px solid;border-collapse: collapse;text-align:center">{printTitle}周转标签</td>' +
                  '</tr>' +
                  '<tr style="border: 1px solid;border-collapse: collapse;height:6mm">' +
                  '<td style="border: 1px solid;border-collapse: collapse;font-size: 6pt">工单号:{orderId}</td>' +
                  '<td  colspan="2" style="border: 1px solid;border-collapse: collapse;font-size: 6pt;width:50%;text-align: center">条码</td>' +
                  '</tr>' +
                  '<tr style="border: 1px solid;border-collapse: collapse;height:6mm">' +
                  '<td style="border: 1px solid;border-collapse: collapse;font-size: 6pt">数量:{quantity}</td>' +
                  '<td colspan="2" rowspan="6" style="border: 1px solid;border-collapse: collapse;font-size: 6pt"></td>' +
                  '</tr>' +
                  '<tr style="border: 1px solid;border-collapse: collapse;height:6mm">' +
                  '<td style="border: 1px solid;border-collapse: collapse;font-size: 6pt">批次号:{batchNumber}</td>' +
                  '</tr>' +
                  '<tr style="border: 1px solid;border-collapse: collapse;height:6mm">' +
                  '<td style="border: 1px solid;border-collapse: collapse;font-size: 6pt">产品料号:{materialCode}</td>' +
                  '</tr>' +
                  '<tr style="border: 1px solid;border-collapse: collapse;height:6mm">' +
                  '<td style="border: 1px solid;border-collapse: collapse;font-size: 6pt">日期:{date}</td>' +
                  '</tr>' +
                  '</table>',
                params: [
                  'orderId',
                  'materialCode',
                  'quantity',
                  'date',
                  'batchNumber',
                  'printTitle'
                ]
              },
              {
                type: 'barcode',
                top: '15mm',
                left: '30mm',
                width: '30mm',
                height: '30mm',
                value: '{code}',
                params: ['code'],
                barcodeType: 'QRCode',
                style: { showBarText: 1, fontSize: 4 }
              }
            ]
          },
          pi: {
            pageName: '冲Pi打印',
            pageWidth: '58mm',
            pageHeight: '40mm',
            templates: [
              {
                type: 'table',
                top: '1mm',
                left: 0,
                width: '56mm',
                height: '38mm',
                value:
                  '<table style="border: 1px solid;border-collapse: collapse;font-size: 10pt;width: 100%">' +
                  '<tr style="border: 1px solid;border-collapse: collapse;height:8mm">' +
                  '<td colspan="4" style="border: 1px solid;border-collapse: collapse;text-align:center">{printTitle}周转标签<span style="font-size:5pt;float:right">{piTypeDesc}</span></td>' +
                  '</tr>' +
                  '<tr style="border: 1px solid;border-collapse: collapse;height:6mm">' +
                  '<td style="border: 1px solid;border-collapse: collapse;font-size: 6pt">工单号:{orderId}</td>' +
                  '<td  colspan="2" style="border: 1px solid;border-collapse: collapse;font-size: 6pt;width:50%;text-align: center">条码</td>' +
                  '</tr>' +
                  '<tr style="border: 1px solid;border-collapse: collapse;height:6mm">' +
                  '<td style="border: 1px solid;border-collapse: collapse;font-size: 6pt">数量:{turnoverQuantity}</td>' +
                  '<td colspan="2" rowspan="6" style="border: 1px solid;border-collapse: collapse;font-size: 6pt"></td>' +
                  '</tr>' +
                  '<tr style="border: 1px solid;border-collapse: collapse;height:6mm">' +
                  '<td style="border: 1px solid;border-collapse: collapse;font-size: 6pt">批次号:{batchNumber}</td>' +
                  '</tr>' +
                  '<tr style="border: 1px solid;border-collapse: collapse;height:6mm">' +
                  '<td style="border: 1px solid;border-collapse: collapse;font-size: 6pt">产品料号:{materialCode}</td>' +
                  '</tr>' +
                  '<tr style="border: 1px solid;border-collapse: collapse;height:6mm">' +
                  '<td style="border: 1px solid;border-collapse: collapse;font-size: 6pt">日期:{datestr}</td>' +
                  '</tr>' +
                  '</table>',
                params: [
                  'orderId',
                  'materialCode',
                  'turnoverQuantity',
                  'datestr',
                  'batchNumber',
                  'printTitle',
                  'piTypeDesc'
                ]
              },
              {
                type: 'barcode',
                top: '15mm',
                left: '30mm',
                width: '30mm',
                height: '30mm',
                value: '{turnoverLabel}',
                params: ['turnoverLabel'],
                barcodeType: 'QRCode',
                style: { showBarText: 1, fontSize: 4 }
              }
            ]
          },
          shapeTest: {
            pageName: '冲外形打印',
            pageWidth: '58mm',
            pageHeight: '40mm',
            templates: [
              {
                type: 'table',
                top: '1mm',
                left: 0,
                width: '56mm',
                height: '38mm',
                value:
                  '<table style="border: 1px solid;border-collapse: collapse;font-size: 10pt;width: 100%">' +
                  '<tr style="border: 1px solid;border-collapse: collapse;height:8mm">' +
                  '<td colspan="4" style="border: 1px solid;border-collapse: collapse;text-align:center">{printTitle}周转标签<span style="font-size:5pt;float:right">Cu{cu}</span></td>' +
                  '</tr>' +
                  '<tr style="border: 1px solid;border-collapse: collapse;height:6mm">' +
                  '<td style="border: 1px solid;border-collapse: collapse;font-size: 6pt">工单号:{orderId}</td>' +
                  '<td  colspan="2" style="border: 1px solid;border-collapse: collapse;font-size: 6pt;width:50%;text-align: center">条码</td>' +
                  '</tr>' +
                  '<tr style="border: 1px solid;border-collapse: collapse;height:6mm">' +
                  '<td style="border: 1px solid;border-collapse: collapse;font-size: 6pt">数量:{turnoverNum}</td>' +
                  '<td colspan="2" rowspan="6" style="border: 1px solid;border-collapse: collapse;font-size: 6pt"></td>' +
                  '</tr>' +
                  '<tr style="border: 1px solid;border-collapse: collapse;height:6mm">' +
                  '<td style="border: 1px solid;border-collapse: collapse;font-size: 6pt">批次号:{batchNumber}</td>' +
                  '</tr>' +
                  '<tr style="border: 1px solid;border-collapse: collapse;height:6mm">' +
                  '<td style="border: 1px solid;border-collapse: collapse;font-size: 6pt">产品料号:{materialCode}</td>' +
                  '</tr>' +
                  '<tr style="border: 1px solid;border-collapse: collapse;height:6mm">' +
                  '<td style="border: 1px solid;border-collapse: collapse;font-size: 6pt">日期:{date}</td>' +
                  '</tr>' +
                  '</table>',
                params: [
                  'orderId',
                  'materialCode',
                  'turnoverNum',
                  'date',
                  'batchNumber',
                  'printTitle',
                  'cu'
                ]
              },
              {
                type: 'barcode',
                top: '15mm',
                left: '30mm',
                width: '30mm',
                height: '30mm',
                value: '{turnoverLabel}',
                params: ['turnoverLabel'],
                barcodeType: 'QRCode',
                style: { showBarText: 1, fontSize: 4 }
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
      async print() {
        this.$emit('fatherMethod')
        let printDataList = []
        for (let i = 0; i < this.printNum; i++) {
          let printData = _.cloneDeep(this.printData)
          if (
            this.$parent.$parent.stickFilmPrint ||
            this.$parent.$parent.labelPrintFun
          ) {
            let num = Number(JSON.parse(JSON.stringify(this.singleNum)))
            if (
              i == this.printNum - 1 &&
              Number(this.totalNum) % Number(this.singleNum) !== 0
            ) {
              num = Number(this.totalNum) % Number(this.singleNum)
            }
            if (this.$parent.$parent.stickFilmPrint) {
              printData.quantity = num

              printData.code =
                this.formData.orderId +
                '/' +
                this.formData.materialCode +
                '/' +
                num +
                '/' +
                this.formData.rawMaterialBatch +
                '/' +
                (Number(this.formData.serialNumber) < 10
                  ? '00' + this.formData.serialNumber
                  : Number(this.formData.serialNumber) < 100
                  ? '0' + this.formData.serialNumber
                  : this.formData.serialNumber)
            }
            if (this.$parent.$parent.labelPrintFun) {
              printData.turnoverQuantity = num

              printData.turnoverLabel =
                this.formData.orderId +
                '/' +
                this.formData.materialCode +
                '/' +
                num +
                '/' +
                this.formData.rawMaterialBatch +
                '/' +
                (Number(this.formData.serialNumber) < 10
                  ? '00' + this.formData.serialNumber
                  : Number(this.formData.serialNumber) < 100
                  ? '0' + this.formData.serialNumber
                  : this.formData.serialNumber)
            }
          }
          printDataList.push(printData)
        }
        if (this.$parent.$parent.stickFilmPrint) {
          await this.$parent.$parent.stickFilmPrint()
        }
        if (this.$parent.$parent.labelPrintFun) {
          await this.$parent.$parent.labelPrintFun()
        }
        if (this.$parent.$parent.shapeTestPrint) {
          await this.$parent.$parent.shapeTestPrint(printDataList)
        }
        preview(this.getPrintConfig(), printDataList)
      }
    }
  }
</script>

<style scoped></style>
