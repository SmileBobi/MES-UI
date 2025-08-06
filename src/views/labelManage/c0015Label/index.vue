<template>
  <div>
    <curd-page
      ref="pageRef"
      :table-columns="tableColumns"
      :query-function="pageQuery"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      checkbox
      @onSelect="handleSelectionChange"
      :show-operation="false"
    >
      <template #more-actions>
        <el-button style="margin-left: 10px" @click="onBatchHandleInnerOne">
          打印内箱标签
        </el-button>
        <el-button style="margin-left: 10px" @click="onBatchHandleInnerTwo">
          打印外箱标签
        </el-button>
        <NoAPackagePrinterPrinter
          style="margin-left: 10px"
          :isShow="true"
          :print-data="printData"
          :print-disable="printDisable"
          :print-type="printType"
          :is-list-button="isListButton"
        />
      </template>
    </curd-page>

    <el-dialog
      ref="innerDialogRef"
      :title="title"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :visible.sync="innerDialogVisible"
      @close="innerDialogVisible=false"
      width="50%"
    >
      <custom-form
        label-width="100px"
        :column="2"
        :footer="false"
        ref="forwardForm"
        :form-config="printInnerOneFormConfig"
        :model="printInnerData"
        :rules="printRules"
      >
        <template v-slot:factoryMaterialNumber="scope">
          <filter-select
            v-model="printInnerData.factoryMaterialNumber"
            :options="materialList"
            option-label="code"
            option-value="code"
            @change="materialCodeChange"
          ></filter-select>
        </template>
      </custom-form>


      <span
        slot="footer"
        class="dialog-footer"
        style="display: flex; justify-content: flex-end"
      >
        <el-button @click="innerDialogVisible = false" style="margin-right: 20px">取 消</el-button>
        <el-popover
          placement="top"
          width="160"
          v-model="popoverVisible">
          <p style="margin-left: 35px;">是否确认打印！</p>
          <div style="text-align: right; margin: 0">
            <el-button @click="popoverVisible = false" style="float: left;">取 消</el-button>
            <NoAPackagePrinterPrinter
              style="float: right"
              :print-data="printData"
              :print-type="printType"
              :print-disable="addPrintDisable"
              :is-list-button="!isListButton"
              @change-innerDialogVisible="changeInnerDialogVisible"
              @before-print="beforePrint"
            />
          </div>
          <el-button slot="reference" type="primary">打印</el-button>
        </el-popover>
      </span>
    </el-dialog>


  </div>
</template>

<script>
import {pageQuery,print} from '@/api/labelManage/c0015Label'
import {queryAll} from '@/api/material/material'
import FilterSelect from "@/components/FilterSelect/index.vue";
import {getDetail} from "@/api/mesCustomMaterialComparison";
import {formatTimeToStr} from "@/api/tcoRetrospect/labelPrint/labelPrint";
import NoAPackagePrinterPrinter from "@/components/NoAPackagePrinter/index.vue";

export default {
  name: 'C0015LabelList',
  components: {NoAPackagePrinterPrinter, FilterSelect},
  data() {
    return {
      printNum: 1,
      pageQuery: pageQuery,
      title: '',
      printDisable: true,
      innerDialogVisible: false,
      dialogVisible: false,
      popoverVisible: false,
      isListButton: true,
      materialList: [],
      selectedLabel: [], //选中的数据
      queryFormData: {
        labelType: '',
        batchNumber: '',
        factoryMaterialNumber: '',
        customMaterialNumber: '',
        labelDateInterval: [],
        poNo: '',
        createUserName: '',
        createTimeInterval: [],
      },
      printInnerData: {
        customId: 'C0015',
        labelType: '',
        poNo:'',
        supplierCode:'201729',
        factoryMaterialNumber: '',
        customMaterialNumber: '',
        mpn:'',
        batchNumber:'',
        packagingQuantity: '',
        labelDate: '',
        printNumber: 1,
      },
      tableColumns: [
        {label: '序号', type: 'index'},
        {label: '标签类别', prop: 'labelType', enumType: 'C0015_LABEL_TYPE'},
        {label: '厂内料号', prop: 'factoryMaterialNumber'},
        {label: 'MPN', prop: 'mpn'},
        {label: '客户料号', prop: 'customMaterialNumber'},
        {label: '供应商代码', prop: 'supplierCode'},
        {label: '批次号', prop: 'batchNumber'},
        {label: '生产日期', prop: 'labelDate'},
        {label: '包装数量', prop: 'packagingQuantity'},
        {label: '流水号', prop: 'serialNumber'},
        {label: 'PO号', prop: 'poNo'},
        {label: '打印时间', prop: 'createTime'},
        {label: '打印人', prop: 'createUser'}
      ],
      printRules: {
        factoryMaterialNumber: [
          {required: true, message: '厂内料号不能为空', trigger: 'blur'}
        ],
        customMaterialNumber: [
          {required: true, message: '客户料号不能为空', trigger: 'blur'}
        ],
        labelDate: [
          {required: true, message: '标签日期不能为空', trigger: 'blur'}
        ],
        poNo: [
          {required: true, message: 'PO号不能为空', trigger: 'blur'}
        ],
        batchNumber: [
          {required: true, message: '批次码不能为空', trigger: 'blur'},
          {max: 12, message: '批次码不能超过12位', trigger: 'blur'}
        ],
        packagingQuantity: [
          {required: true, message: '包装数量不能为空', trigger: 'blur'},
          {
            validator: (rule, value, callback) => {
              let numReg = /^(0+)|[^\d]+/
              let numRe = new RegExp(numReg)
              if (numRe.test(value)) {
                callback(new Error('包装数量只能输入正整数'))
              } else {
                callback()
              }
            },
            trigger: 'blur'
          }
        ],
        printNumber: [
          {required: true, message: '打印份数不能为空', trigger: 'blur'},
          {
            validator: (rule, value, callback) => {
              let numReg = /^(0+)|[^\d]+/
              let numRe = new RegExp(numReg)
              if (numRe.test(value)) {
                callback(new Error('打印份数只能输入正整数'))
              } else {
                callback()
              }
            },
            trigger: 'blur'
          }
        ]
      },
    }
  },
  computed: {
    queryFormConfig() {
      return [
        {itemType: 'select', prop: 'labelType', placeholder: '标签类别', enum: 'C0015_LABEL_TYPE'},
        {itemType: 'input', prop: 'batchNumber', placeholder: '批次号'},
        {itemType: 'input', prop: 'factoryMaterialNumber', placeholder: '厂内料号'},
        {itemType: 'input', prop: 'customMaterialNumber', placeholder: '客户料号'},
        {
          itemType: 'datePicker',
          prop: 'labelDateInterval',
          type: 'datetimerange',
          valueFormat: 'yyyy-MM-dd HH:mm:ss',
          startPlaceholder: '生产开始时间',
          endPlaceholder: '生产结束时间'
        },
        {itemType: 'input', prop: 'poNo', placeholder: 'PO号'},
        {itemType: 'input', prop: 'createUserName', placeholder: '打印人'},
        {
          itemType: 'datePicker',
          prop: 'createTimeInterval',
          type: 'datetimerange',
          valueFormat: 'yyyy-MM-dd HH:mm:ss',
          startPlaceholder: '打印开始时间',
          endPlaceholder: '打印结束时间'
        }
      ]
    },
    printInnerOneFormConfig() {
      if(this.printData.labelType === "NX"){
        return [
          {itemType: 'input', prop: 'supplierCode', label: '供应商代码', placeholder: '201729', disabled: true},
          {itemType: 'select', prop: 'factoryMaterialNumber', label: '厂内料号', hasSlot: true},
          {
            itemType: 'input',
            prop: 'customMaterialNumber',
            label: '客户料号',
            placeholder: '请选择客户料号',
            disabled: true
          },
          {itemType: 'input', prop: 'batchNumber', label: '批次号',placeholder: '请输入'},
          {itemType: 'input', prop: 'packagingQuantity', label: '包装数量', placeholder: ''},
          {itemType: 'datePicker', prop: 'labelDate', label: '标签日期', placeholder: '请选择', valueFormat:'yyyy-MM-dd'},
          {itemType: 'input', prop: 'printNumber', label: '打印份数', placeholder: '请输入'}
        ]
      }else{
        return [
          {itemType: 'input', prop: 'supplierCode', label: '供应商代码', placeholder: '201729', disabled: true},
          {itemType: 'select', prop: 'factoryMaterialNumber', label: '厂内料号', hasSlot: true},
          {
            itemType: 'input',
            prop: 'customMaterialNumber',
            label: '客户料号',
            placeholder: '请选择客户料号',
            disabled: true
          },
          {itemType: 'input', prop: 'poNo', label: 'PO号',placeholder: '请输入'},
          {itemType: 'input', prop: 'batchNumber', label: '批次号',placeholder: '请输入'},
          {itemType: 'input', prop: 'packagingQuantity', label: '包装数量', placeholder: ''},
          {itemType: 'datePicker', prop: 'labelDate', label: '标签日期', placeholder: '请选择', valueFormat:'yyyy-MM-dd'},
          {itemType: 'input', prop: 'printNumber', label: '打印份数', placeholder: '请输入'}
        ]
      }

    },
    printData() {
      return {
        serialNumber: '',
        vendorCode:'201729',
        customId: this.printInnerData.customId,
        labelType: this.printInnerData.labelType,
        supplierCode: this.printInnerData.supplierCode,
        factoryMaterialNumber: this.printInnerData.factoryMaterialNumber,
        customMaterialNumber: this.printInnerData.customMaterialNumber,
        poNo:this.printInnerData.poNo,
        mpn:this.printInnerData.mpn,
        batchNumber: this.printInnerData.batchNumber,
        labelDate: this.printInnerData.labelDate,
        dateCode:this.printInnerData.labelDate.split('-')[0].slice(2,4)+this.printInnerData.labelDate.split('-')[1]+this.printInnerData.labelDate.split('-')[2],
        packingDate:this.printInnerData.labelDate.split('-')[0]+this.printInnerData.labelDate.split('-')[1]+this.printInnerData.labelDate.split('-')[2],
        packagingQuantity: parseInt(this.printInnerData.packagingQuantity),
        printNumber: parseInt(this.printInnerData.printNumber)
      }
    },
    printType() {
      if (this.printData.labelType == "NX") {
        return 'C0015LabelInnerOneBoxMetal'
      } else {
        return 'C0015LabelInnerTwoBoxMetal'
      }
    },
  // 当必填字段全部填完后才能打印
    addPrintDisable() {
      if(this.printData.labelType === "NX"&&this.printInnerData.factoryMaterialNumber && this.printInnerData.customMaterialNumber && this.printInnerData.packagingQuantity&& this.printInnerData.batchNumber){
          return false
      }else if(this.printData.labelType === "WX"&&this.printInnerData.factoryMaterialNumber && this.printInnerData.customMaterialNumber && this.printInnerData.packagingQuantity&& this.printInnerData.batchNumber&& this.printInnerData.poNo){
          return false
      }
      return true
    },
  },
  mounted() {
    this.printInnerData.labelDate = formatTimeToStr(new Date(), "yyyy-MM-dd");
    this.initMaterialList()
  },
  methods: {
    changeInnerDialogVisible(val) {
      this.innerDialogVisible = val;
    },
    onBatchHandleInnerOne() {
      this.title = "打印内箱标签"
      this.printInnerData.labelType = "NX"
      this.innerDialogVisible = true
    },
    onBatchHandleInnerTwo() {
      this.title = "打印外箱标签"
      this.printInnerData.labelType = "WX"
      this.innerDialogVisible = true
    },
    materialCodeChange() {
      // 查询客户料号
      let params = {
        customId: this.printInnerData.customId,
        factoryMaterialNumber: this.printInnerData.factoryMaterialNumber
      }
      getDetail(params)
        .then(res => {
          let detail = res.data
          console.log('detail', detail)
          if (detail && detail.customMaterialNumber) {
            this.printInnerData.customMaterialNumber = detail.customMaterialNumber
            this.printInnerData.mpn = detail.specification
          } else {
            this.$message({
              type: 'error',
              dangerouslyUseHTMLString: true,
              message:
                '<h1>厂内料号对应的客户料号不存在，请先添加客户物料对照信息！</h1>'
            })
          }
        })
    },
    initMaterialList() {
      queryAll().then((res) => {
        this.materialList = res.data
      })
    },
    handleSelectionChange(val) {
      this.selectedLabel = val
      if (this.selectedLabel.length == 1) {
        this.printInnerData.labelType = val[0].labelType
        this.printInnerData.supplierCode = val[0].supplierCode
        this.printInnerData.factoryMaterialNumber = val[0].factoryMaterialNumber
        this.printInnerData.customMaterialNumber = val[0].customMaterialNumber
        this.printInnerData.mpn = val[0].mpn
        this.printInnerData.batchNumber = val[0].batchNumber
        this.printInnerData.poNo = val[0].poNo
        this.printInnerData.labelDate = val[0].labelDate
        this.printInnerData.packagingQuantity = val[0].packagingQuantity
        this.printInnerData.printNumber = 1
        this.printData.qrCode = val[0].serialNumber
        if(val[0].labelType==="NX"){
          this.printData.serialNumber = val[0].serialNumber.slice(-4)
        }
        this.printDisable = false
      } else if (this.selectedLabel.length > 1) {
        this.$message.warning('请选择一条数据进行打印！')
        this.printDisable = true
      } else {
        this.printDisable = true
      }
    },
    async beforePrint(printDataList) {
      await print(this.printInnerData).then(res => {
        for (let i = 0; i < res.data.length; i++) {
          printDataList[i].qrCode = res.data[i]
          printDataList[i].serialNumber = res.data[i].slice(-4)
        }
      })
    }
  }
}
</script>

<style scoped>
</style>
