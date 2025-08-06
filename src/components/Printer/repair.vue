<template>
  <div>
    <el-button @click="showPrintDialog" :disabled="printDisable">
      补印
    </el-button>
    <el-dialog
      title="打印"
      :visible.sync="dialogVisible"
      width="400px"
      style="text-align: left"
      :close-on-click-modal="false"
      :append-to-body="true"
    >
      <el-row>
        <el-input-number
          v-model="printNum"
          :min="1"
          :max="500"
          placeholder="打印数量"
        ></el-input-number>
      </el-row>
      <el-row style="margin-top: 20px" v-if="isShow">
        <el-date-picker
          v-model="printDate"
          type="date"
          placeholder="选择日期"
          value-format="yyyy-MM-dd"
        ></el-date-picker>
      </el-row>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="print">确定打印</el-button>
      </template>
    </el-dialog>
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
      rowData: { type: Object },
      printTitle: { type: String }
    },
    data() {
      return {
        printNum: 1,
        dialogVisible: false,
        printDate: '',
        // printTitle: '',
        printConfig: {
          cu: {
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
                  'printTitle'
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
                  '<td colspan="4" style="border: 1px solid;border-collapse: collapse;text-align:center">{printTitle}周转标签<span style="font-size:5pt;float:right">{cuName}</span></td>' +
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
                  'cuName'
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

    mounted() {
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
        this.dialogVisible = true
      },
      async print() {
        let printDataList = []
        for (let i = 0; i < this.printNum; i++) {
          let printData = _.cloneDeep(this.rowData)
          printData.printTitle = this.printTitle
          printDataList.push(printData)
        }
        if (this.$parent.beforePrint) {
          await this.$parent.beforePrint(printDataList, this.printNum)
        }
        // if (this.$parent.beforePrint) {
        //   await this.$parent.beforePrint(printDataList, this.printNum)
        // }
        console.log(printDataList)
        preview(this.getPrintConfig(), printDataList)
      }
    }
  }
</script>

<style scoped></style>
