<template>
  <div>
    <el-button
      v-if="isListButton"
      @click="rePrint"
      :disabled="printDisable"
      type="primary"
    >
      补印
    </el-button>
    <el-button
      v-else
      @click="print"
      type="primary"
      :disabled="printDisable"
      style="margin-left: 10px"
    >
      确认
    </el-button>
  </div>
</template>

<script>
import {preview} from '@/plugins/printer'

export default {
  name: 'NoAPackagePrinterPrinter',
  props: {
    printType: {type: String, required: true},
    printData: Object,
    printDisable: {type: Boolean, default: false},
    isEditPrintNum: {type: Boolean, default: false},
    editPrintNumToDefalut: Number,
    isShow: {type: Boolean, required: false},
    isListButton: {type: Boolean, required: false},
  },
  data() {
    return {
      printNum: 1,
      dialogVisible: false,
      printDate: '',
      printConfig: {
        C0001LabelInnerOneBoxMetal: {
          pageName: 'C0001内箱：金属标签',
          pageWidth: '65mm',
          pageHeight: '25mm',
          templates: [
            {
              type: 'table',
              top: 8,
              left: 8,
              width: 230,
              height: '25mm',
              value:
                '<table style="border: 2px solid;border-collapse: collapse;width: 100%;height: 60px">' +
                '<tr>' +
                '<td style="width:150px;border: 1px solid;border-collapse: collapse;font-size: 5pt;">From：{origin}<br>TO：{destination}</td>' +
                '<td style="width:150px;border: 1px solid;border-collapse: collapse;font-size: 6pt;font-weight: bold;">Bonded：</td>' +
                '</tr>' +
                '<tr>' +
                '<td style="width:150px;border: 1px solid;border-collapse: collapse;font-size: 5pt;">PART NO：{partNo}</td>' +
                '<td style="width:150px;border: 1px solid;border-collapse: collapse;font-size: 6pt;font-weight: bold;">NT：     <span style="float:right">g</span></td>' +
                '</tr>' +
                '<tr>' +
                '<td colspan="6" style="width:150px;border: 1px solid;border-collapse: collapse;height: 50px"></td>' +
                '</tr>' +
                '</table>',
              params: [
                'origin',
                'destination',
                'partNo',
                'qrCode',
              ]
            },
            {
              type: 'barcode',
              top: 45,
              left: 28,
              width: '50mm',
              height: '10mm',
              value: '{qrCode}',
              params: ['qrCode'],
              barcodeType: '128Auto',
              style: {showBarText: 1}
            }
          ]
        },
        C0001LabelInnerTwoBoxMetal: {
          pageName: 'C0001内箱：金属+PI标签',
          pageWidth: '65mm',
          pageHeight: '25mm',
          templates: [
            {
              type: 'table',
              top: 5,
              left: 8,
              width: 230,
              height: '25mm',
              value:
                '<table style="border: 2px solid;border-collapse: collapse;width: 100%;height: 60px">' +
                '<tr>' +
                '<td colspan="6" style="width:150px;border: 1px solid;border-collapse: collapse;font-size: 5pt;text-align:center;">SOft Card NO：{softCardNO}</td>' +
                '</tr>' +
                '<tr>' +
                '<td style="width:150px;border: 1px solid;border-collapse: collapse;font-size: 5pt;">From：{origin}<br>TO：{destination}</td>' +
                '<td style="width:150px;border: 1px solid;border-collapse: collapse;font-size: 6pt;font-weight: bold;">Bonded：</td>' +
                '</tr>' +
                '<tr>' +
                '<td style="width:150px;border: 1px solid;border-collapse: collapse;font-size: 5pt;">PART NO：{partNo}</td>' +
                '<td style="width:150px;border: 1px solid;border-collapse: collapse;font-size: 6pt;font-weight: bold;">NT：     <span style="float:right">g</span></td>' +
                '</tr>' +
                '<tr>' +
                '<td colspan="6" style="width:150px;border: 1px solid;border-collapse: collapse;height: 40px"></td>' +
                '</tr>' +
                '</table>',
              params: [
                'softCardNO',
                'origin',
                'destination',
                'partNo',
                'qrCode',
              ]
            },
            {
              type: 'barcode',
              top: 52,
              left: 28,
              width: '50mm',
              height: '8mm',
              value: '{qrCode}',
              params: ['qrCode'],
              barcodeType: '128Auto',
              style: {showBarText: 1}
            }
          ]
        },
        C0001LabelOuterBoxMetal: {
          pageName: 'C0001外箱标签',
          pageWidth: '70mm',
          pageHeight: '30mm',
          templates: [
            {
              type: 'table',
              top: 20,
              left: 8,
              width: 230,
              height: '25mm',
              value:
                '<table style="border: 0px solid;border-collapse: collapse;width: 100%;height: 70px;font-size: 8pt;">' +
                '<tr>' +
                '<td style="width:150px;border: 0px solid;border-collapse: collapse;text-align:center;vertical-align:middle;">FROM：{origin}</td>' +
                '<td style="width:150px;border: 0px solid;border-collapse: collapse;font-weight: bold;">NT：     <span style="float:right">g</span></td>' +
                '</tr>' +
                '<tr>' +
                '<td colspan="6" style="width:150px;border: 0px solid;border-collapse: collapse;height: 65px"></td>' +
                '</tr>' +
                '</table>',
              params: [
                'origin',
                'qrCode',
              ]
            },
            {
              type: 'barcode',
              top: 40,
              left: 35,
              width: '50mm',
              height: '15mm',
              value: '{qrCode}',
              params: ['qrCode'],
              barcodeType: '128Auto',
              style: {showBarText: 1}
            }
          ]
        },
        C0002LabelInnerBoxMetal: {
          pageName: 'C0002内箱标签',
          pageWidth: '65mm',
          pageHeight: '25mm',
          templates: [
            {
              type: 'table',
              top: 5,
              left: 8,
              width: 230,
              height: '25mm',
              value:
                '<table style="border: 0px solid;border-collapse: collapse;width: 100%;height: 75px">' +
                '<tr>' +
                '<td colspan="6" style="width:150px;border: 0px solid;border-collapse: collapse;font-size: 7pt;height: 30px"><span style="float:left;margin-top: -10px">MITAC </span><span style="float:left;margin-top: -10px;margin-left: 7px">  PN：</span></td>' +
                '</tr>' +
                '<tr>' +
                '<td colspan="6" style="width:150px;border: 0px solid;border-collapse: collapse;font-size: 7pt;height: 30px"><span style="float:left;margin-top: -2px;margin-left: 30px">QTY：</span><span style="float:left;margin-top: 10px;margin-left: 90px;font-size: 6pt">NT：</span><span style="float:right;margin-top: 10px;font-size: 6pt">g</span></td>' +
                '</tr>' +
                '<tr>' +
                '<td colspan="6" style="width:150px;border: 0px solid;border-collapse: collapse;font-size: 7pt;height: 25px"><span style="float:left;margin-top: -5px;margin-left: 30px">DATE： </span></td>' +
                '</tr>' +
                '</table>',
              params: ['customMaterialNumber', 'innerBoxQuantity', 'labelDate']
            },
            {
              type: 'barcode',
              top: 7,
              left: 80,
              width: '20mm',
              height: '6mm',
              value: '{customMaterialNumber}',
              params: ['customMaterialNumber'],
              barcodeType: '128Auto',
              style: {showBarText: 1, fontSize: 5}
            },
            {
              type: 'barcode',
              top: 35,
              left: 80,
              width: '20mm',
              height: '6mm',
              value: '{innerBoxQuantity}',
              params: ['innerBoxQuantity'],
              barcodeType: '128Auto',
              style: {showBarText: 1, fontSize: 5}
            },
            {
              type: 'barcode',
              top: 65,
              left: 80,
              width: '20mm',
              height: '6mm',
              value: '{labelDate}',
              params: ['labelDate'],
              barcodeType: '128Auto',
              style: {showBarText: 1, fontSize: 5}
            }
          ]
        },
        C0002LabelOuterBoxMetal: {
          pageName: 'C0002外箱标签(保税为是)',
          pageWidth: '80mm',
          pageHeight: '120mm',
          templates: [
            {
              type: 'table',
              top: 15,
              left: 5,
              width: "76mm",
              height: '118mm',
              value:
                '<table style="border: 1px solid;border-collapse: collapse;width: 100%;">' +
                '<tr>' +
                '<td style="width:50%;border: 1px solid;border-collapse: collapse;font-size: 10pt;height: 60px">' +
                '<span style="float:left;top: 0px;margin-left: 20px;">Lead</span>' +
                '<span style="float:left;top: 0px;margin-left: 23px">Free</span>' +
                '<br>' +
                '<span style="float:left;top: 5px;margin-left: 20px;">FROM：KEYIN</span>' +
                '<br>' +
                '<span style="float:left;top: 6px;margin-left: 28px;">TO：MTTAC</span>' +
                '</td>' +
                '<td style="width:50%;border: 1px solid;border-collapse: collapse;font-size: 10pt;height: 60px">' +
                '<div style="width:100px;height:30px;border: 1px solid;margin: 5px 5px 5px 22px;">' +
                '<div style="height:20px;border: 0px solid;margin: 7px 5px 5px 20px;"><span style="font-size: 10pt;">Lead Free</span></div>' +
                '</div>' +
                '</td>' +
                '</tr>' +
                '<tr>' +
                '<td colspan="6" style="width:100%;border: 1px solid;border-collapse: collapse;font-size: 10pt;height: 60px">' +
                '<div style="height:20px;border: 0px solid;margin: -33px 5px 5px 10px;"><span style="float:left;font-weight: bold;">(3S).PKG.ID：{pkgId}</span></div>' +
                '</td>' +
                '</tr>' +
                '<tr>' +
                '<td colspan="6" style="width:100%;border: 1px solid;border-collapse: collapse;font-size: 10pt;height: 60px">' +
                '<div style="height:20px;border: 0px solid;margin: -30px 5px 5px 10px;"><span style="float:left;font-weight: bold;">(K).PURCHASE.PR.DER.or：{derOr}</span></div>' +
                '</td>' +
                '</tr>' +
                '<tr>' +
                '<td colspan="6" style="width:100%;border: 1px solid;border-collapse: collapse;font-size: 10pt;height: 60px">' +
                '<div style="height:20px;border: 0px solid;margin: -30px 5px 5px 10px;"><span style="float:left;font-weight: bold;">(P)MIIAC.PART.NUMBER：{customMaterialNumber}</span></div>' +
                '</td>' +
                '</tr>' +
                '<tr>' +
                '<td style="width:50%;border: 1px solid;border-collapse: collapse;font-size: 9pt;height: 60px">' +
                '<div style="height:20px;border: 0px solid;margin: -28px 5px 5px 5px;"><span style="float:left;font-weight: bold;">(Q)QUANITY：{packageQuantity}</span></div>' +
                '</td>' +
                '<td style="width:50%;border: 1px solid;border-collapse: collapse;font-size: 9pt;height: 60px">' +
                '<div style="height:20px;border: 0px solid;margin: -28px 5px 5px 5px;"><span style="float:left;font-weight: bold;">(X).P2.QUANITY：{minPackagingQuantity}</span></div>' +
                '</td>' +
                '</tr>' +
                '<tr>' +
                '<td style="width:150px;border: 1px solid;border-collapse: collapse;font-size: 10pt;height: 60px;font-weight: bold;"><div style="margin-left: 10px;">DELIVERY.DATE：</div></td>' +
                '<td style="width:150px;border: 1px solid;border-collapse: collapse;font-size: 10pt;height: 60px;font-weight: bold;"><div style="margin-left: 30px;">{labelDateStr}</div></td>' +
                '</tr>' +
                '<tr>' +
                '<td style="width:150px;border: 1px solid;border-collapse: collapse;font-size: 10pt;height: 60px;font-weight: bold;">' +
                '<div style="margin-left: 10px;margin-top: 5px">PACKAGE.COUNT</div>' +
                '<br>' +
                '<div style="margin-left: 10px;margin-top: -5px">' +
                '<span style="float:left;top: 0px;margin-left: 5px">{currentPackage}</span>' +
                '<span style="float:left;top: 0px;margin-left: 30px">OF</span>' +
                '<span style="float:left;top: 0px;margin-left: 40px">{totalBoxNumber}</span>' +
                '</div>' +
                '</td>' +
                '<td style="width:150px;border: 1px solid;border-collapse: collapse;font-size: 10pt;height: 60px;font-weight: bold;">' +
                '<div style="margin-left: 20px;margin-top: 5px">Bonded,Product</div>' +
                '<br>' +
                '<div style="margin-left: 10px;margin-top: -5px">' +
                '<span style="float:left;top: 0px;margin-left: 5px">YES：√</span>' +
                '<span style="float:left;top: 0px;margin-left: 20px">NO：□</span>' +
                '</div>' +
                '</td>' +
                '</tr>' +
                '</table>',
              params: ['pkgId', 'derOr', 'customMaterialNumber', 'packageQuantity', 'minPackagingQuantity', 'labelDateStr', 'currentPackage', 'totalBoxNumber']
            },
            {
              type: 'barcode',
              top: 90,
              left: 40,
              width: '60mm',
              height: '10mm',
              value: '{pkgId}',
              params: ['pkgId'],
              barcodeType: '128Auto',
              style: {showBarText: 0}
            },
            {
              type: 'barcode',
              top: 152,
              left: 40,
              width: '60mm',
              height: '10mm',
              value: '{derOr}',
              params: ['derOr'],
              barcodeType: '128Auto',
              style: {showBarText: 0}
            },
            {
              type: 'barcode',
              top: 212,
              left: 40,
              width: '60mm',
              height: '10mm',
              value: '{customMaterialNumber}',
              params: ['customMaterialNumber'],
              barcodeType: '128Auto',
              style: {showBarText: 0}
            },
            {
              type: 'barcode',
              top: 272,
              left: 13,
              width: '35mm',
              height: '10mm',
              value: '{packageQuantity}',
              params: ['packageQuantity'],
              barcodeType: '128Auto',
              style: {showBarText: 0}
            },
            {
              type: 'barcode',
              top: 272,
              left: 153,
              width: '35mm',
              height: '10mm',
              value: '{minPackagingQuantity}',
              params: ['minPackagingQuantity'],
              barcodeType: '128Auto',
              style: {showBarText: 0}
            }
          ]
        },
        C0002LabelOuterBoxNotBondMetal: {
          pageName: 'C0002外箱标签(保税为否)',
          pageWidth: '80mm',
          pageHeight: '120mm',
          templates: [
            {
              type: 'table',
              top: 15,
              left: 5,
              width: "76mm",
              height: '118mm',
              value:
                '<table style="border: 1px solid;border-collapse: collapse;width: 100%;">' +
                '<tr>' +
                '<td style="width:50%;border: 1px solid;border-collapse: collapse;font-size: 10pt;height: 60px">' +
                '<span style="float:left;top: 0px;margin-left: 20px;">Lead</span>' +
                '<span style="float:left;top: 0px;margin-left: 23px">Free</span>' +
                '<br>' +
                '<span style="float:left;top: 5px;margin-left: 20px;">FROM：KEYIN</span>' +
                '<br>' +
                '<span style="float:left;top: 6px;margin-left: 28px;">TO：MTTAC</span>' +
                '</td>' +
                '<td style="width:50%;border: 1px solid;border-collapse: collapse;font-size: 10pt;height: 60px">' +
                '<div style="width:100px;height:30px;border: 1px solid;margin: 5px 5px 5px 22px;">' +
                '<div style="height:20px;border: 0px solid;margin: 7px 5px 5px 20px;"><span style="font-size: 10pt;">Lead Free</span></div>' +
                '</div>' +
                '</td>' +
                '</tr>' +
                '<tr>' +
                '<td colspan="6" style="width:100%;border: 1px solid;border-collapse: collapse;font-size: 10pt;height: 60px">' +
                '<div style="height:20px;border: 0px solid;margin: -33px 5px 5px 10px;"><span style="float:left;font-weight: bold;">(3S).PKG.ID：{pkgId}</span></div>' +
                '</td>' +
                '</tr>' +
                '<tr>' +
                '<td colspan="6" style="width:100%;border: 1px solid;border-collapse: collapse;font-size: 10pt;height: 60px">' +
                '<div style="height:20px;border: 0px solid;margin: -30px 5px 5px 10px;"><span style="float:left;font-weight: bold;">(K).PURCHASE.PR.DER.or：{derOr}</span></div>' +
                '</td>' +
                '</tr>' +
                '<tr>' +
                '<td colspan="6" style="width:100%;border: 1px solid;border-collapse: collapse;font-size: 10pt;height: 60px">' +
                '<div style="height:20px;border: 0px solid;margin: -30px 5px 5px 10px;"><span style="float:left;font-weight: bold;">(P)MIIAC.PART.NUMBER：{customMaterialNumber}</span></div>' +
                '</td>' +
                '</tr>' +
                '<tr>' +
                '<td style="width:50%;border: 1px solid;border-collapse: collapse;font-size: 9pt;height: 60px">' +
                '<div style="height:20px;border: 0px solid;margin: -28px 5px 5px 5px;"><span style="float:left;font-weight: bold;">(Q)QUANITY：{packageQuantity}</span></div>' +
                '</td>' +
                '<td style="width:50%;border: 1px solid;border-collapse: collapse;font-size: 9pt;height: 60px">' +
                '<div style="height:20px;border: 0px solid;margin: -28px 5px 5px 5px;"><span style="float:left;font-weight: bold;">(X).P2.QUANITY：{minPackagingQuantity}</span></div>' +
                '</td>' +
                '</tr>' +
                '<tr>' +
                '<td style="width:150px;border: 1px solid;border-collapse: collapse;font-size: 10pt;height: 60px;font-weight: bold;"><div style="margin-left: 10px;">DELIVERY.DATE：</div></td>' +
                '<td style="width:150px;border: 1px solid;border-collapse: collapse;font-size: 10pt;height: 60px;font-weight: bold;"><div style="margin-left: 30px;">{labelDateStr}</div></td>' +
                '</tr>' +
                '<tr>' +
                '<td style="width:150px;border: 1px solid;border-collapse: collapse;font-size: 10pt;height: 60px;font-weight: bold;">' +
                '<div style="margin-left: 10px;margin-top: 5px">PACKAGE.COUNT</div>' +
                '<br>' +
                '<div style="margin-left: 10px;margin-top: -5px">' +
                '<span style="float:left;top: 0px;margin-left: 5px">{currentPackage}</span>' +
                '<span style="float:left;top: 0px;margin-left: 30px">OF</span>' +
                '<span style="float:left;top: 0px;margin-left: 40px">{totalBoxNumber}</span>' +
                '</div>' +
                '</td>' +
                '<td style="width:150px;border: 1px solid;border-collapse: collapse;font-size: 10pt;height: 60px;font-weight: bold;">' +
                '<div style="margin-left: 20px;margin-top: 5px">Bonded,Product</div>' +
                '<br>' +
                '<div style="margin-left: 10px;margin-top: -5px">' +
                '<span style="float:left;top: 0px;margin-left: 5px">YES：□</span>' +
                '<span style="float:left;top: 0px;margin-left: 20px">NO：√</span>' +
                '</div>' +
                '</td>' +
                '</tr>' +
                '</table>',
              params: ['pkgId', 'derOr', 'customMaterialNumber', 'packageQuantity', 'minPackagingQuantity', 'labelDateStr', 'currentPackage', 'totalBoxNumber']
            },
            {
              type: 'barcode',
              top: 90,
              left: 40,
              width: '60mm',
              height: '10mm',
              value: '{pkgId}',
              params: ['pkgId'],
              barcodeType: '128Auto',
              style: {showBarText: 0}
            },
            {
              type: 'barcode',
              top: 152,
              left: 40,
              width: '60mm',
              height: '10mm',
              value: '{derOr}',
              params: ['derOr'],
              barcodeType: '128Auto',
              style: {showBarText: 0}
            },
            {
              type: 'barcode',
              top: 212,
              left: 40,
              width: '60mm',
              height: '10mm',
              value: '{customMaterialNumber}',
              params: ['customMaterialNumber'],
              barcodeType: '128Auto',
              style: {showBarText: 0}
            },
            {
              type: 'barcode',
              top: 272,
              left: 13,
              width: '35mm',
              height: '10mm',
              value: '{packageQuantity}',
              params: ['packageQuantity'],
              barcodeType: '128Auto',
              style: {showBarText: 0}
            },
            {
              type: 'barcode',
              top: 272,
              left: 153,
              width: '35mm',
              height: '10mm',
              value: '{minPackagingQuantity}',
              params: ['minPackagingQuantity'],
              barcodeType: '128Auto',
              style: {showBarText: 0}
            }
          ]
        },
        C0015LabelInnerOneBoxMetal: {
          pageName: 'C0015内箱',
          pageWidth: '80mm',
          pageHeight: '60mm',
          templates: [
            {
              type: 'table',
              top: 8,
              left: 8,
              width: 300,
              height: '60mm',
              value:
                '<table style="border: 0px solid;border-collapse: collapse;width: 100%;height: 10px;font-size: 6pt;">' +
                '<tr>' +
                '<td  colspan="2" style="border: 0px solid;border-collapse: collapse;text-align:center;vertical-align:middle;line-height: 3;">苏州盈科电子有限公司</td>' +
                '</tr>' +
                '<tr>' +
                '<td  colspan="2" style="border: 0px solid;border-collapse: collapse;text-align:left;vertical-align:middle;font-size: 5.5pt;line-height: 2;">MPN:{mpn}</td>' +
                '</tr>' +
                '<tr>' +
                '<td  colspan="2" style="border: 0px solid;border-collapse: collapse;text-align:left;vertical-align:middle;white-space: nowrap;font-size: 10pt;line-height: 2;">Compeq PN:{customMaterialNumber}</td>' +
                '</tr>' +
                '<tr>' +
                '<td colspan="2" style="border: 0px solid;border-collapse: collapse;text-align:left;vertical-align:middle;white-space: nowrap;font-size: 10pt;line-height: 2;">Vendor code:{vendorCode}</td>' +
                '</tr>' +
                '<tr>' +
                '<td colspan="2"  style="border: 0px solid;border-collapse: collapse;text-align:left;vertical-align:middle;white-space: nowrap;font-size: 10pt;line-height: 2;">Lot No:{batchNumber}</td>' +
                '</tr>' +
                '<tr>' +
                '<td colspan="2"  style="border: 0px solid;border-collapse: collapse;text-align:left;vertical-align:middle;white-space: nowrap;font-size: 10pt;line-height: 2;">Date Code-V:{dateCode}</td>' +
                '</tr>' +
                '<tr>' +
                '<td style="width:50%;border: 0px solid;border-collapse: collapse;text-align:left;vertical-align:middle;white-space: nowrap;font-size: 10pt;line-height: 2;">Quantity:{packagingQuantity}</td>' +
                '<td style="width:50%;border: 0px solid;border-collapse: collapse;text-align:left;vertical-align:middle;font-size: 10pt;line-height: 2;">RoHS</td>' +
                '</tr>' +
                '<tr>' +
                '<td colspan="2"  style="border: 0px solid;border-collapse: collapse;text-align:left;vertical-align:middle;white-space: nowrap;font-size: 10pt;line-height: 2;">PacKing date:{packingDate}{serialNumber}</td>' +
                '</tr>' +
                '</table>',
              params: [
                'mpn',
                'customMaterialNumber',
                'vendorCode',
                'batchNumber',
                'labelDate',
                'packagingQuantity',
                'qrCode',
                'serialNumber',
                'dateCode',
                'packingDate',
              ]
            },
            {
              type: 'barcode',
              top: 80,
              left: 160,
              width: 80,
              height: 90,
              barcodeType: 'QRCode',
              value: '{qrCode}',
              params: ['qrCode']
            }
          ]
        },
        C0015LabelInnerTwoBoxMetal: {
          pageName: 'C0015外箱',
          pageWidth: '80mm',
          pageHeight: '60mm',
          templates: [
            {
              type: 'table',
              top: 5,
              left: 5,
              bottom:5,
              width: 285,
              height: '65mm',
              value:
                '<table style="border: 1px solid;border-collapse: collapse;width: 100%;height:100%;font-size: 6pt;">' +
                '<tr>' +
                '<td  colspan="2" style="border: 1px solid;border-collapse: collapse;text-align:center;vertical-align:middle;line-height: 2;">苏州盈科电子有限公司</td>' +
                '</tr>' +
                '<tr>' +
                '<td  style="border: 1px solid;border-collapse: collapse;text-align:center;vertical-align:middle;white-space: nowrap;font-size: 6pt;line-height: 2;">供应商代码</td>' +
                '<td  style="border: 1px solid;border-collapse: collapse;text-align:center;vertical-align:middle;white-space: nowrap;font-size: 6pt;line-height: 2;">201729</td>' +
                '</tr>' +
                '<tr>' +
                '<td  style="border: 1px solid;border-collapse: collapse;text-align:center;vertical-align:middle;white-space: nowrap;font-size: 6pt;line-height: 2;">原厂料号</td>' +
                '<td  style="border: 1px solid;border-collapse: collapse;text-align:center;vertical-align:middle;white-space: nowrap;font-size: 6pt;line-height: 2;">{factoryMaterialNumber}</td>' +
                '</tr>' +
                '<tr>' +
                '<td  style="border: 1px solid;border-collapse: collapse;text-align:center;vertical-align:middle;white-space: nowrap;font-size: 6pt;line-height: 2;">华通料号</td>' +
                '<td  style="border: 1px solid;border-collapse: collapse;text-align:center;vertical-align:middle;white-space: nowrap;font-size: 6pt;line-height: 2;">{customMaterialNumber}</td>' +
                '</tr>' +
                '<tr>' +
                '<td  style="border: 1px solid;border-collapse: collapse;text-align:center;vertical-align:middle;white-space: nowrap;font-size: 6pt;line-height: 2;">规格</td>' +
                '<td  style="border: 1px solid;border-collapse: collapse;text-align:center;vertical-align:middle;font-size: 6pt;line-height: 2;">{mpn}</td>' +
                '</tr>' +
                '<tr>' +
                '<td  style="border: 1px solid;border-collapse: collapse;text-align:center;vertical-align:middle;white-space: nowrap;font-size: 6pt;line-height: 2;">PO</td>' +
                '<td  style="border: 1px solid;border-collapse: collapse;text-align:center;vertical-align:middle;white-space: nowrap;font-size: 6pt;line-height: 2;">{poNo}</td>' +
                '<tr>' +
                '<td  style="border: 1px solid;border-collapse: collapse;text-align:center;vertical-align:middle;white-space: nowrap;font-size: 6pt;line-height: 2;">LOT NO</td>' +
                '<td  style="border: 1px solid;border-collapse: collapse;text-align:center;vertical-align:middle;white-space: nowrap;font-size: 6pt;line-height: 2;">{batchNumber}</td>' +
                '</tr>' +
                '<tr>' +
                '<td  style="border: 1px solid;border-collapse: collapse;text-align:center;vertical-align:middle;white-space: nowrap;font-size: 6pt;line-height: 2;">生产数量</td>' +
                '<td  style="border: 1px solid;border-collapse: collapse;text-align:center;vertical-align:middle;white-space: nowrap;font-size: 6pt;line-height: 2;">{packagingQuantity}</td>' +
                '</tr>' +
                '<tr>' +
                '<td  style="border: 1px solid;border-collapse: collapse;text-align:center;vertical-align:middle;white-space: nowrap;font-size: 6pt;line-height: 2;">生产日期</td>' +
                '<td  style="border: 1px solid;border-collapse: collapse;text-align:center;vertical-align:middle;white-space: nowrap;font-size: 6pt;line-height: 2;">{packingDate}</td>' +
                '</tr>' +
                '<tr>' +
                '<td  colspan="2"  style="border: 1px solid;border-collapse: collapse;text-align:center;vertical-align:middle;white-space: nowrap;font-size: 6pt;line-height: 2;">RoHS</td>' +
                '</tr>' +
                '</table>',
              params: [
                'mpn',
                'factoryMaterialNumber',
                'customMaterialNumber',
                'vendorCode',
                'batchNumber',
                'labelDate',
                'packagingQuantity',
                'poNo',
                'packingDate',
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
    console.log(this.printData)
    if (this.isEditPrintNum === true) {
      this.printNum = this.editPrintNumToDefalut
    }
  },
  computed: {},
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
      this.$parent.$parent.$parent.popoverVisible = false
      // 打印前操作,获取打印份数
      if (this.$parent.$parent.$parent.totalNumber) {
        await this.$parent.$parent.$parent.totalNumber()
      }
      this.printNum = this.printData.printNumber
      console.log("this.printNum::" + this.printNum)
      let printDataList = []
      for (let i = 0; i < this.printNum; i++) {
        let printData = _.cloneDeep(this.printData)
        if (this.printDate && this.printDate1 !== '') {
          printData.qrCode = this.printDate
        }
        printDataList.push(printData)
      }
      console.log(printDataList)
      // 关闭父组件的dialog
      this.$emit('change-innerDialogVisible', false)
      // 打印前操作
      if (this.$parent.$parent.$parent.beforePrint) {
        await this.$parent.$parent.$parent.beforePrint(printDataList)
      }
      // 刷新列表
      this.$parent.$parent.$parent.$refs.pageRef.query(
        this.$parent.$parent.$parent.$refs.pageRef.queryFormData
      )

      preview(this.getPrintConfig(), printDataList)
    },
    async rePrint() {
      this.printNum = this.printData.printNumber
      let printDataList = []
      for (let i = 0; i < this.printNum; i++) {
        let printData = _.cloneDeep(this.printData)
        if (this.printDate && this.printDate1 !== '') {
          printData.qrCode = this.printDate
        }
        printDataList.push(printData)
      }

      preview(this.getPrintConfig(), printDataList)
    }
  }
}
</script>

<style scoped></style>
