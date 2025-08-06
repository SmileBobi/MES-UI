<template>
  <div>
    <el-button
      v-if="printType == 'dc'"
      @click="showPrintDialog"
      :disabled="printDisable"
      type="primary"
    >
      DC打印
    </el-button>
    <el-button
      v-else-if="printType == 'cu'"
      @click="showPrintDialog"
      :disabled="printDisable"
      type="primary"
    >
      补印
    </el-button>
    <el-button
      v-else
      @click="showPrintDialog"
      type="primary"
      :disabled="printDisable"
    >
      打印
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
      rowData: { type: Object }
    },
    data() {
      return {
        printNum: 1,
        dialogVisible: false,
        printDate: '',
        printConfig: {
          factoryLabel: {
            pageName: '厂内标签',
            pageWidth: '70mm',
            pageHeight: '40mm',
            templates: [
              {
                type: 'table',
                top: 0,
                left: 12,
                width: 230,
                height: '25mm',
                value:
                  '<table style="border: 2px solid;border-collapse: collapse;font-size: 10pt;width: 100%"><tr><td colspan="2" style="border: 1px solid;border-collapse: collapse;"><div style="text-align: center"><span>苏州盈科电子有限公司</span><span style="float: right;font-size: 8pt">专案&nbsp;</span></div></td></tr><tr><td style="border: 1px solid;border-collapse: collapse">客户：{customId}</td><td style="border: 1px solid;border-collapse: collapse">料号：{factoryMaterialNumber}</td></tr><tr><td colspan="2"style="border: 1px solid;border-collapse: collapse">客户料号：{customMaterialNumber}</td></tr><tr><td style="border: 1px solid;border-collapse: collapse">日期：{today}</td><td style="border: 1px solid;border-collapse: collapse">数量：{quantity}PCS</td></tr></table>',
                params: [
                  'customId',
                  'factoryMaterialNumber',
                  'customMaterialNumber',
                  'quantity',
                  'today'
                ]
              },
              {
                type: 'barcode',
                top: '25mm',
                left: 12,
                width: 290,
                height: '10mm',
                value: '{barcodeValue}',
                params: ['barcodeValue'],
                barcodeType: '128Auto',
                style: { showBarText: 0 }
              }
            ]
          },
          // C0010 - 内箱
          C0010NX: {
            pageName: 'C0010内箱',
            pageWidth: '302px',
            pageHeight: '226px',
            previewWidth: 800,
            previewHeight: 700,
            templates: [
              {
                type: 'html',
                top: 0,
                left: 0,
                width: 302,
                height: 100,
                value:
                  '<p style="width: 302px;text-align: center;font-size: 12px">Supplier {supplierName}</p>',
                params: ['supplierName']
              },
              {
                type: 'html',
                top: 23,
                left: 12,
                width: 202,
                height: 24,
                value:
                  '<p style="width: 302px;font-size: 10px">批次：{batch}</p>',
                style: { alignment: 'center' },
                params: ['batch']
              },
              {
                type: 'html',
                top: 48,
                left: 12,
                width: 202,
                height: 24,
                value:
                  '<p style="width: 302px;font-size: 10px">SN：{snVal}</p>',
                params: ['snVal']
              },
              {
                type: 'barcode',
                top: 69,
                left: 12,
                width: 200,
                height: 20,
                barcodeType: 'EAN128A',
                value: '{snVal}',
                params: ['snVal'],
                style: { showBarText: 0 }
              },
              {
                type: 'html',
                top: 97,
                left: 12,
                width: 231,
                height: 18,
                value:
                  '<p style="width: 302px;font-size: 10px">供应商Lot：{supplierLot}</p>',
                params: ['supplierLot']
              },
              {
                type: 'barcode',
                top: 95,
                left: 123,
                width: 95,
                height: 16,
                barcodeType: 'EAN128A',
                value: '{supplierLot}',
                params: ['supplierLot'],
                style: { showBarText: 0 }
              },
              {
                type: 'html',
                top: 120,
                left: 12,
                width: 99,
                height: 18,
                value:
                  '<p style="width: 302px;font-size: 10px">Data：{today}</p>',
                params: ['today']
              },
              {
                type: 'barcode',
                top: 118,
                left: 90,
                width: 120,
                height: 16,
                barcodeType: 'EAN128A',
                value: '{today}',
                params: ['today'],
                style: { showBarText: 0 }
              },
              {
                type: 'html',
                top: 145,
                left: 12,
                width: 60,
                height: 18,
                value:
                  '<p style="width: 302px;font-size: 10px">QTY：{quantity}</p>',
                params: ['quantity']
              },
              {
                type: 'barcode',
                top: 143,
                left: 80,
                width: 100,
                height: 16,
                barcodeType: 'EAN128A',
                value: '{quantity}',
                params: ['quantity'],
                style: { showBarText: 0 }
              },
              {
                type: 'html',
                top: 170,
                left: 12,
                width: 200,
                height: 18,
                value:
                  '<p style="width: 302px;font-size: 10px">Item：{customMaterialNumber}</p>',
                params: ['customMaterialNumber']
              },
              {
                type: 'html',
                top: 190,
                left: 12,
                width: 20,
                height: 18,
                value: '<p style="width: 302px;font-size: 8px">APSPEC：</p>'
              },
              {
                type: 'html',
                top: 185,
                left: 45,
                width: 20,
                height: 40,
                value:
                  '<p style="width: 235px;font-size: 8px">{specification}</p>',
                params: ['specification']
              },
              {
                type: 'ellipse',
                top: 40,
                left: 210,
                width: 50,
                height: 40,
                intLineStyle: 0,
                intLineWidth: 1
              },
              {
                type: 'text',
                top: 52,
                left: 224,
                width: 50,
                height: 40,
                value: '{month}月',
                params: ['month']
              },
              {
                type: 'text',
                top: 90,
                left: 215,
                width: 60,
                height: 18,
                value: 'RoHS/HF'
              },
              {
                type: 'barcode',
                top: 110,
                left: 215,
                width: 60,
                height: 60,
                barcodeType: 'QRCode',
                value: '{customId}#{batch}',
                params: ['customId', 'batch']
              }
            ]
          },
          C0010WX: {
            pageName: 'C0010外箱',
            pageWidth: '302px',
            pageHeight: '188px',
            previewWidth: 800,
            previewHeight: 700,
            templates: [
              {
                type: 'text',
                top: 5,
                left: 0,
                width: 302,
                height: 30,
                value: 'Supplier：{supplierName}',
                style: { alignment: 'center', fontName: '黑体' },
                params: ['supplierName']
              },
              {
                type: 'text',
                top: 30,
                left: 12,
                width: 200,
                height: 25,
                value: '批次：{batch}',
                params: ['batch']
              },
              {
                type: 'text',
                top: 60,
                left: 12,
                width: 100,
                height: 25,
                value: 'QTY：{quantity}',
                params: ['quantity']
              },
              {
                type: 'barcode',
                top: 58,
                left: 80,
                width: 120,
                height: 18,
                barcodeType: '128Auto',
                value: '{quantity}',
                style: { showBarText: 0 },
                params: ['quantity']
              },
              {
                type: 'text',
                top: 90,
                left: 12,
                width: 200,
                height: 25,
                value: 'Item：{customMaterialNumber}',
                params: ['customMaterialNumber']
              },
              {
                type: 'text',
                top: 120,
                left: 12,
                width: 60,
                height: 25,
                value: 'APSPEC: '
              },
              {
                type: 'text',
                top: 120,
                left: 60,
                width: 260,
                height: 60,
                value: '{specification}',
                style: { fontSize: 8 },
                params: ['specification']
              },
              {
                type: 'ellipse',
                top: 15,
                left: 215,
                width: 40,
                height: 30,
                intLineStyle: 0,
                intLineWidth: 1
              },
              {
                type: 'text',
                top: 23,
                left: 224,
                width: 50,
                height: 40,
                value: '{month}月',
                params: ['month']
              },
              {
                type: 'text',
                top: 54,
                left: 214,
                width: 60,
                height: 20,
                value: 'RoHS/HF'
              },
              {
                type: 'barcode',
                top: 66,
                left: 214,
                width: 60,
                height: 60,
                barcodeType: 'QRCode',
                value: '{customId}#{batch}',
                params: ['customId', 'batch']
              }
            ]
          },
          // TCO未全检标签
          labelPrintType: {
            pageName: 'TCO包装标签',
            pageWidth: '70mm',
            pageHeight: '40mm',
            templates: [
              {
                type: 'table',
                top: 0,
                left: 12,
                width: 230,
                height: '25mm',
                value:
                  '<table style="border: 2px solid;border-collapse: collapse;font-size: 10pt;width: 100%"><tr><td colspan="2" style="border: 1px solid;border-collapse: collapse;"><div style="text-align: center"><span>苏州盈科电子有限公司</span></div></td></tr><tr><td colspan="2"style="border: 1px solid;border-collapse: collapse">厂内批次编码：{batchCode}</td></tr><tr><td style="border: 1px solid;border-collapse: collapse">料号：{materialCode}</td><td style="border: 1px solid;border-collapse: collapse">数量：{count}</td></tr><tr><td style="border: 1px solid;border-collapse: collapse">线别：{lineType}</td><td style="border: 1px solid;border-collapse: collapse">班次：{classes}</td></tr><tr><td colspan="2" style="border: 1px solid;border-collapse: collapse">日期：{today}</td></tr></table>',
                params: [
                  'batchCode',
                  'materialCode',
                  'count',
                  'today',
                  'lineType',
                  'classes'
                ]
              },
              {
                type: 'barcode',
                top: '26mm',
                left: 12,
                width: 250,
                height: '10mm',
                barcodeType: '128Auto',
                value: '{batchCode}',
                params: ['batchCode'],
                style: { showBarText: 0 }
              }
            ]
          }, // TCO全检标签
          labelPrintCheckedType: {
            pageName: 'TCO包装标签',
            pageWidth: '70mm',
            pageHeight: '40mm',
            templates: [
              {
                type: 'table',
                top: 0,
                left: 12,
                width: 230,
                height: '30mm',
                value:
                  '<table style="border: 2px solid;border-collapse: collapse;font-size: 10pt;width: 100%"><tr><td colspan="2" style="border: 1px solid;border-collapse: collapse;"><div style="text-align: center"><span>苏州盈科电子有限公司</span></div></td></tr><tr><td colspan="2"style="border: 1px solid;border-collapse: collapse">厂内批次编码：{batchCode}</td></tr><tr><td style="border: 1px solid;border-collapse: collapse">料号：{materialCode}</td><td style="border: 1px solid;border-collapse: collapse">数量：{count}</td></tr><tr><td style="border: 1px solid;border-collapse: collapse">线别：{lineType}</td><td style="border: 1px solid;border-collapse: collapse">班次：{classes}</td></tr><tr><td style="border: 1px solid;border-collapse: collapse">日期：{today}</td><td style="border: 1px solid;border-collapse: collapse">全检：{fullInspection}</td></tr><tr><td style="border: 1px solid;border-collapse: collapse">目检：{visualInspection}</td><td style="border: 1px solid;border-collapse: collapse">GNG：{gng}</td></tr></table>',
                params: [
                  'batchCode',
                  'materialCode',
                  'count',
                  'today',
                  'lineType',
                  'classes',
                  'fullInspection',
                  'visualInspection',
                  'gng'
                ]
              },
              {
                type: 'barcode',
                top: '31mm',
                left: 12,
                width: 250,
                height: '8mm',
                barcodeType: '128Auto',
                value: '{batchCode}',
                params: ['batchCode'],
                style: { showBarText: 0 }
              }
            ]
          },
          // 专案
          packageLabel: {
            pageName: '包装箱号标签',
            pageWidth: '60mm',
            pageHeight: '40mm',
            templates: [
              {
                type: 'table',
                top: 10,
                left: 8,
                width: 200,
                height: '35mm',
                value:
                  '<table style="border: 2px solid;border-collapse: collapse;font-size: 6pt;width: 100%;height: 120px">' +
                  '<tr>' +
                  '<td colspan="2" style="border: 1px solid;border-collapse: collapse;">' +
                  '<div style="text-align: center"><span>苏州盈科电子有限公司</span></div>' +
                  '</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse">客户：{customId}</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">料号：{factoryMaterialNumber}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse">客户料号：{customMaterialNumber}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse">数量：{quantity}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse">包装日期：{today}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse;text-align:center;word-wrap:break-word;word-break:break-all;overflow:hidden;">{packageNumber}</td>' +
                  '</tr>' +
                  '</table>',
                params: [
                  'customId',
                  'factoryMaterialNumber',
                  'customMaterialNumber',
                  'quantity',
                  'today',
                  'packageNumber'
                ]
              },
              {
                type: 'barcode',
                top: 65,
                left: 135,
                width: '20mm',
                height: '20mm',
                value: '{packageNumber}',
                params: ['packageNumber'],
                barcodeType: 'QRCode',
                style: { showBarText: 1 }
              }
            ]
          },
          // 非专案
          packageLabelNoProject: {
            pageName: '包装箱号标签',
            pageWidth: '60mm',
            pageHeight: '40mm',
            templates: [
              {
                type: 'table',
                top: 10,
                left: 8,
                width: 200,
                height: '35mm',
                value:
                  '<table style="border: 2px solid;border-collapse: collapse;font-size: 6pt;width: 100%;height: 120px">' +
                  '<tr>' +
                  '<td colspan="2" style="border: 1px solid;border-collapse: collapse;">' +
                  '<div style="text-align: center"><span>苏州盈科电子有限公司</span></div>' +
                  '</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse">客户：{customId}</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">料号：{factoryMaterialNumber}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse">客户料号：{customMaterialNumber}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse">数量：{quantity}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse">包装日期：{today}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse;text-align:center;word-wrap:break-word;word-break:break-all;overflow:hidden;">{packageNumber}</td>' +
                  '</tr>' +
                  '</table>',
                params: [
                  'customId',
                  'factoryMaterialNumber',
                  'customMaterialNumber',
                  'quantity',
                  'today',
                  'packageNumber'
                ]
              },
              {
                type: 'barcode',
                top: 65,
                left: 135,
                width: '20mm',
                height: '20mm',
                value: '{packageNumber}',
                params: ['packageNumber'],
                barcodeType: 'QRCode',
                style: { showBarText: 1 }
              }
            ]
          },
          // 专案tco
          packageLabelTco: {
            pageName: '标签管理厂内标签',
            pageWidth: '60mm',
            pageHeight: '40mm',
            templates: [
              {
                type: 'table',
                top: 20,
                left: 6,
                width: 210,
                height: '35mm',
                value:
                  '<table style="border: 2px solid;border-collapse: collapse;font-size: 6pt;width: 100%;height: 120px">' +
                  '<tr>' +
                  '<td colspan="2" style="border: 1px solid;border-collapse: collapse;">' +
                  '<div style="text-align: center"><span>苏州盈科电子有限公司</span>\xa0\xa0\xa0\xa0\xa0\xa0\xa0\xa0\xa0\xa0\xa0\xa0<span style="font-size: 5pt">专案&nbsp;</span></div>' +
                  '</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse">客户：{customId}</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">料号：{factoryMaterialNumber}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse">客户料号：{customMaterialNumber}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse">线别：{productionLine}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse">数量：{quantity}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse">日期：{today}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse">DC：{dc}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse;text-align:center;word-wrap:break-word;word-break:break-all;overflow:hidden;">{packageNumber}</td>' +
                  '</tr>' +
                  '</table>',
                params: [
                  'customId',
                  'factoryMaterialNumber',
                  'customMaterialNumber',
                  'productionLine',
                  // 'equipmentId',
                  'dc',
                  'quantity',
                  'today',
                  'packageNumber'
                ]
              },
              {
                type: 'barcode',
                top: 47,
                left: 123,
                width: '25mm',
                height: '25mm',
                barcodeType: 'QRCode',
                value: '{packageNumber}',
                params: ['packageNumber'],
                qrCodeVersion: { version: 7 }
              }
            ]
          },
          // 非专案tco
          packageLabelTcoNoProject: {
            pageName: '标签管理厂内标签',
            pageWidth: '60mm',
            pageHeight: '40mm',
            templates: [
              {
                type: 'table',
                top: 20,
                left: 6,
                width: 210,
                height: '35mm',
                value:
                  '<table style="border: 2px solid;border-collapse: collapse;font-size: 6pt;width: 100%;height: 120px">' +
                  '<tr>' +
                  '<td colspan="2" style="border: 1px solid;border-collapse: collapse;">' +
                  '<div style="text-align: center"><span>苏州盈科电子有限公司</span></div>' +
                  '</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse">客户：{customId}</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">料号：{factoryMaterialNumber}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse">客户料号：{customMaterialNumber}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse">线别：{productionLine}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse">数量：{quantity}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse">日期：{today}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse">DC：{dc}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:110px;border: 1px solid;border-collapse: collapse;text-align:center;word-wrap:break-word;word-break:break-all;overflow:hidden;">{packageNumber}</td>' +
                  '</tr>' +
                  '</table>',
                params: [
                  'customId',
                  'factoryMaterialNumber',
                  'customMaterialNumber',
                  'productionLine',
                  // 'equipmentId',
                  'dc',
                  'quantity',
                  'today',
                  'packageNumber'
                ]
              },
              // <td style="width: 125px;border: 1px solid;border-collapse: collapse">设备编码：{equipmentId}</td></tr>
              {
                type: 'barcode',
                top: 47,
                left: 123,
                width: '25mm',
                height: '25mm',
                barcodeType: 'QRCode',
                value: '{packageNumber}',
                params: ['packageNumber'],
                qrCodeVersion: { version: 7 }
              }
            ]
          },
          tcoFactoryLabelPrint: {
            pageName: 'tco厂内标签',
            pageWidth: '60mm',
            pageHeight: '40mm',
            templates: [
              {
                type: 'table',
                top: 20,
                left: 8,
                width: 205,
                height: '35mm',
                value:
                  '<table style="border: 2px solid;border-collapse: collapse;font-size: 5pt;width: 100%;height: 120px">' +
                  '<tr>' +
                  '<td style="width:100px;border: 1px solid;border-collapse: collapse">机种：{machineType}</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">数量：{count}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:100px;border: 1px solid;border-collapse: collapse">线别：{productionLine}</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">班别：{classes}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:100px;border: 1px solid;border-collapse: collapse">日期：{today}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:100px;border: 1px solid;border-collapse: collapse">全检：{fullInspection}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:100px;border: 1px solid;border-collapse: collapse">目检：{visualInspection}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:100px;border: 1px solid;border-collapse: collapse">GNG：{gng}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:100px;border: 1px solid;border-collapse: collapse">DC：{dc}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="width:100px;border: 1px solid;border-collapse: collapse;text-align:center;word-wrap:break-word;word-break:break-all;overflow:hidden;">{packageCode}</td>' +
                  '</tr>' +
                  '</table>',
                params: [
                  'machineType',
                  'count',
                  'today',
                  'productionLine',
                  'classes',
                  'fullInspection',
                  'visualInspection',
                  'gng',
                  'equipmentId',
                  'dc',
                  'packageCode'
                ]
              },
              // <tr><td style="border: 1px solid;border-collapse: collapse">设备编码：{equipmentId}</td><td style="border: 1px solid;border-collapse: collapse">DC：{dc}</td></tr>
              {
                type: 'barcode',
                top: 47,
                left: 117,
                width: '25mm',
                height: '25mm',
                barcodeType: 'QRCode',
                value: '{packageCode}',
                params: ['packageCode'],
                qrCodeVersion: { version: 7 }
              }
            ]
          },
          dc: {
            pageName: 'TCO投料DC打印',
            pageWidth: '30mm',
            pageHeight: '25mm',
            templates: [
              {
                type: 'barcode',
                top: 0,
                left: 4,
                width: '18mm',
                height: '18mm',
                barcodeType: 'QRCode',
                value: '{value}',
                params: ['value']
              },
              {
                type: 'table',
                top: '16mm',
                left: '1mm',
                width: '30mm',
                height: '7mm',
                value:
                  '<table style="border: 0px solid;border-collapse: collapse;font-size: 6pt;width: 90%;height: 7px">' +
                  '<tr>' +
                  '<td colspan="2" style="border: 0px solid;border-collapse: collapse;">' +
                  '<div style="text-align: left"><span>{materialCode}</span></div>' +
                  '</td>' +
                  '</table>',
                params: ['materialCode']
              }
              // {
              //   type: 'text',
              //   top: '16mm',
              //   left: '2mm',
              //   width: '33mm',
              //   height: '7mm',
              //   value: '{materialCode}',
              //   params: ['materialCode'],
              //   style: { showBarText: 2, alignJustify: 'left', fontSize: 4 }
              // }
              // {
              //   type: 'text',
              //   top: '16mm',
              //   left: 0.5,
              //   width: '30mm',
              //   height: '5mm',
              //   value: '{finishedProductMaterialCode}',
              //   params: ['finishedProductMaterialCode'],
              //   style: { showBarText: 2, alignJustify: 'center', fontSize: 4 }
              // }
            ]
          },
          fixedAsset: {
            pageName: 'TCO投料DC打印',
            pageWidth: '65mm',
            pageHeight: '65mm',
            templates: [
              {
                type: 'table',
                top: '3mm',
                left: '1mm',
                width: '62mm',
                height: '62mm',
                value:
                  '<table style="border: 2px solid;border-collapse: collapse;font-size: 10pt;width: 100%;height: 220px">' +
                  '<tr>' +
                  '<td colspan="2" style="border: 1px solid;border-collapse: collapse;">' +
                  '<div style="text-align: center"><span>苏州盈科电子有限公司</span></div>' +
                  '</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="border: 1px solid;border-collapse: collapse">资产标签号</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">{tagNum}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="border: 1px solid;border-collapse: collapse">资产名称</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">{name}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="border: 1px solid;border-collapse: collapse">入账年月</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">{enableDate}</td>' +
                  '</tr>' +
                  '<tr>' +
                  '<td style="border: 1px solid;border-collapse: collapse">所在部门</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">{department}</td>' +
                  '</tr>' +
                  '</table>',
                params: ['tagNum', 'name', 'enableDate', 'department']
              }
            ]
          },
          resume: {
            pageName: 'TCO投料DC打印',
            pageWidth: '813px',
            pageHeight: '1154px',
            templates: [
              {
                type: 'html',
                top: 20,
                left: 0,
                width: 780,
                height: 100,
                value:
                  '<h1 style="width: 780px;text-align: center;font-size: 28px">治具履历表</h1>'
              },
              {
                type: 'table',
                top: 100,
                left: 14,
                width: 740,
                height: 800,
                value:
                  '<table style="border: 1px solid;border-collapse: collapse;font-size: 14px;width: 100%;table-layout: fixed">' +
                  '<tr style="height:40px;word-wrap:break-word">' +
                  '<td style="border: 1px solid;border-collapse: collapse;height:40px">治具编号</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">{gaugeCode}</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">治具名称</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">{gaugeName}</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">治具类别</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">{gaugeTypeDesc}</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">制作日期</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">{creationDate}</td>' +
                  '</tr>' +
                  '<tr style="height:30px;word-wrap:break-word">' +
                  '<td style="border: 1px solid;border-collapse: collapse;height:30px">序列号上限</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">{serialNumberUpperLimit}</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">良率下限</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">{yieldFloor}</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">验收人</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">{acceptUserName}</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">验收日期</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">{acceptTime}</td>' +
                  '</tr>' +
                  '<tr style="height:30px;word-wrap:break-word">' +
                  '<td style="border: 1px solid;border-collapse: collapse;height:30px">使用次数</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">{useCount}</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">上次保养数</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">{lastMaintainCount}</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">下次保养数</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">{estimateMaintainCount}</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">保养周期</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">{maintainCycle}</td>' +
                  '</tr>' +
                  '<tr style="height:30px;word-wrap:break-word">' +
                  '<td style="border: 1px solid;border-collapse: collapse;height:30px">穴数</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">{cavity}</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">所属机种</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">{machineName}</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">所属工序</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">{procedureName}</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">保养预警阈值</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">{maintenanceWarningThreshold}</td>' +
                  '</tr>' +
                  '<tr style="height:30px;word-wrap:break-word">' +
                  '<td style="border: 1px solid;border-collapse: collapse;height:30px">治具寿命上限</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse">{lifeUpperLimit}</td>' +
                  '<td style="border: 1px solid;border-collapse: collapse"></td>' +
                  '<td style="border: 1px solid;border-collapse: collapse"></td>' +
                  '<td style="border: 1px solid;border-collapse: collapse"></td>' +
                  '<td style="border: 1px solid;border-collapse: collapse"></td>' +
                  '<td style="border: 1px solid;border-collapse: collapse"></td>' +
                  '<td style="border: 1px solid;border-collapse: collapse"></td>' +
                  '</tr>' +
                  '<tr style="height:50px;word-wrap:break-word" rowspan="2">' +
                  '<td rowspan="2" style="border: 1px solid;border-collapse: collapse;height:30px">备注</td>' +
                  '<td  rowspan="2" colspan="7" style="border: 1px solid;border-collapse: collapse"></td>' +
                  '</tr>' +
                  '</table>',
                params: [
                  'gaugeCode',
                  'gaugeName',
                  'gaugeTypeDesc',
                  'creationDate',
                  'serialNumberUpperLimit',
                  'yieldFloor',
                  'acceptUserName',
                  'acceptTime',
                  'useCount',
                  'lastMaintainCount',
                  'estimateMaintainCount',
                  'maintainCycle',
                  'cavity',
                  'machineName',
                  'procedureName',
                  'maintenanceWarningThreshold',
                  'lifeUpperLimit'
                ]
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
      console.log(this.rowData)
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
          let printData = _.cloneDeep(this.printData)
          if (this.printDate && this.printDate1 !== '') {
            printData.today = this.printDate
          }
          printDataList.push(printData)
        }
        if (this.$parent.beforePrint) {
          await this.$parent.beforePrint(printDataList, this.printNum)
        }
        // tco标签打印前操作
        if (this.$parent.$parent.$parent.$parent.printBeforeToDo) {
          await this.$parent.$parent.$parent.$parent.printBeforeToDo(
            printDataList,
            this.printNum
          )
        }
        preview(this.getPrintConfig(), printDataList)
      }
    }
  }
</script>

<style scoped></style>
