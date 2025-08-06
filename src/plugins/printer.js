import {getLodop} from '@/assets/lodop/LodopFuncs'

/**
 * 打印模板配置：
 *    pageName: 打印页名称
 *    pageWidth: 打印页宽度
 *    pageHeight: 打印页高度
 *    previewWidth: 预览页宽度
 *    previewHeight: 预览页高度
 *    templates:  模板项，列表
 * 模板项配置 —— templates :
 *      type: 类型[text、table、barcode、html]
 *      top: 距离打印页顶端的距离
 *      left: 距离打印页左侧的距离
 *      width: 宽度
 *      height: 高度
 *      value: 打印内容，如果有参数的话，需要在params中定义，同时，将参数名称用{}括起来
 *      params: 动态参数，字符串列表
 */

/**
 * 根据属性创建 LODOP
 *
 * @param pageName  纸张名称
 * @param pageWidth 纸张宽度（mm）
 * @param pageHeight  纸张高度（mm）
 * @param previewWidth  预览窗口宽度，默认800px
 * @param previewHeight 预览窗口高度，默认600px
 */
function _CreateLodop(
  pageName,
  pageWidth,
  pageHeight,
  previewWidth = 800,
  previewHeight = 600
) {
  let LODOP = getLodop()
  LODOP.PRINT_INIT(pageName)
  // 纸张大小
  LODOP.SET_PRINT_PAGESIZE(1, pageWidth, pageHeight, '')
  // 预览窗口大小
  LODOP.SET_PREVIEW_WINDOW(2, 0, 0, previewWidth, previewHeight)
  // 预览窗口禁止最小化，并始终最前
  // LODOP.SET_SHOW_MODE('PREVIEW_NO_MINIMIZE', true)
  return LODOP
}

/**
 * 解析模板和数据
 * @param tempItem
 * @param data
 * @private
 */
// function _TempParser(tempItem = [], data = {}) {
//   if (!tempItem || tempItem.length === 0) {
//     return []
//   }
//   let temp = _.cloneDeep(tempItem)
//   if (data) {
//     let temContent = []
//     temp.forEach((item) => {
//       if (item.params && item.params.length > 0) {
//         item.params.forEach((param) => {
//           item.value = strTempToValue(item.value, param, data[param])
//         })
//       }
//       temContent.push(item)
//     })
//     return temContent
//   } else {
//     return temp
//   }
// }

function _TempParser(tempItem = [], data = []) {
  if (!tempItem || tempItem.length === 0) {
    return []
  }
  let temp = _.cloneDeep(tempItem)
  if (data && data.length > 0) {
    let temContent = []
    data.forEach((dataItem) => {
      let conItem = temp.map((item) => {
        let _item = _.cloneDeep(item)
        if (_item.params && _item.params.length > 0) {
          _item.params.forEach((param) => {
            _item.value = strTempToValue(_item.value, param, dataItem[param])
          })
        }
        return _item
      })
      temContent.push(conItem)
    })

    return temContent
  } else {
    return temp
  }
}

function strTempToValue(str, paramKey, value) {
  let reg = new RegExp('({' + paramKey + '})', 'g')
  return str.replace(reg, value || '')
}

function _AddPrintItem(LODOP, tempItem) {
  let printItem = _.cloneDeep(tempItem)

  switch (printItem.type) {
    case 'text':
      LODOP.ADD_PRINT_TEXT(
        printItem.top,
        printItem.left,
        printItem.width,
        printItem.height,
        printItem.value
      )
      break
    case 'barcode': {
      LODOP.ADD_PRINT_BARCODE(
        printItem.top,
        printItem.left,
        printItem.width,
        printItem.height,
        printItem.barcodeType,
        printItem.value
      )
      if (printItem.style && printItem.style.showBarText >= 0) {
        //设置是否显示下方的文字
        LODOP.SET_PRINT_STYLEA(0, 'ShowBarText', printItem.style.showBarText)
      }
      if (printItem.qrCodeVersion && printItem.qrCodeVersion.version) {
        // 版本1：最大值17个字符
        // 版本2：最大值32个字符
        // 版本3：最大值53个字符
        // 版本5：最大值106个字符
        // 版本7： 最大值154个字符
        // 版本10：最大值135个汉字 271个字符
        // 版本14：最大值229个汉字，458个字符
        // 超出了会有内容溢出提示“QRCord data overflow”，如果条码内容为空提示“QRCord data null”
        LODOP.SET_PRINT_STYLEA(0, "QRCodeVersion", printItem.qrCodeVersion.version);
      }
      break
    }
    case 'table': {
      LODOP.ADD_PRINT_TABLE(
        printItem.top,
        printItem.left,
        printItem.width,
        printItem.height,
        printItem.value
      )
      break
    }
    case 'html': {
      LODOP.ADD_PRINT_HTM(
        printItem.top,
        printItem.left,
        printItem.width,
        printItem.height,
        printItem.value
      )
      break
    }
    case 'ellipse': {
      LODOP.ADD_PRINT_ELLIPSE(
        printItem.top,
        printItem.left,
        printItem.width,
        printItem.height,
        printItem.intLineStyle,
        printItem.intLineWidth
      )
    }
  }

  // 调整样式
  if (printItem.style) {
    // 展示二维码/条形码文本
    LODOP.SET_PRINT_STYLEA(
      0,
      'showBarText',
      printItem.style.showBarText ? 1 : 0
    )
    // 文本居中
    if (printItem.style.alignment) {
      LODOP.SET_PRINT_STYLEA(
        0,
        'Alignment',
        printItem.style.alignment === 'left'
          ? 1
          : printItem.style.alignment === 'center'
            ? 2
            : 3
      )
    }
    // 文本居中
    if (printItem.style.alignJustify) {
      LODOP.SET_PRINT_STYLEA(
        0,
        'AlignJustify',
        printItem.style.alignJustify === 'left'
          ? 1
          : printItem.style.alignJustify === 'center'
            ? 2
            : 3
      )
    }
    // 字体
    if (printItem.style.fontName) {
      LODOP.SET_PRINT_STYLEA(0, 'FontName', printItem.style.fontName)
    }
    // 字体大小
    if (printItem.style.fontSize) {
      LODOP.SET_PRINT_STYLEA(0, 'FontSize', printItem.style.fontSize)
    }
  }
}

/**
 * 预览打印模板
 * @param temp  打印模板
 */
function previewTemp(temp) {
  let LODOP = _CreateLodop(temp.pageName, temp.pageWidth, temp.pageHeight)
  let printContent = _TempParser(temp.templates)
  printContent.forEach((printItem) => {
    _AddPrintItem(LODOP, printItem)
  })
  LODOP.PREVIEW()
}

function preview(temp, data) {
  let LODOP = _CreateLodop(
    temp.pageName,
    temp.pageWidth,
    temp.pageHeight,
    temp.previewWidth,
    temp.previewHeight
  )
  let printContent = _TempParser(temp.templates, data)
  printContent.forEach((printPage) => {
    LODOP.NewPageA()
    printPage.forEach((printItem) => {
      _AddPrintItem(LODOP, printItem)
    })
  })
  // LODOP.PRINT_DESIGN()
  LODOP.PREVIEW()
}

function getPrinterList() {
  let LODOP = getLodop()
  let printerCount = LODOP.GET_PRINTER_COUNT()
  let printerList = []
  for (let i = 0; i < printerCount; i++) {
    printerList.push({
      label: LODOP.GET_PRINTER_NAME(i),
      value: i
    })
  }
  return printerList
}

export {previewTemp, preview, getPrinterList}
