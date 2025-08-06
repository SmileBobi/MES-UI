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
    >
      <el-row>
        <p>是否打印？</p>
        <!-- <el-input-number
          v-model="printNum"
          :min="1"
          :max="500"
          placeholder="打印数量"
          disabled
        ></el-input-number> -->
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
      isShow: { type: Boolean, required: false }
    },
    data() {
      return {
        printNum: 1,
        dialogVisible: false,
        printDate: '',
        printConfig: {
          fixedAsset: {
            pageName: '固定资产打印',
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
      // if (this.isEditPrintNum === true) {
      //   this.printNum = this.editPrintNumToDefalut
      // }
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
        let printData = _.cloneDeep(this.printData)
        for (let i = 0; i < printData.list.length; i++) {
          printDataList.push(printData.list[i])
        }
        console.log(printDataList)
        // tco标签打印前操作
        preview(this.getPrintConfig(), printDataList)
      }
    }
  }
</script>

<style scoped></style>
