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
      @close="innerDialogVisible = false"
      :width="width"
    >
      <custom-form
        ref="formRef"
        :label-width="labelWidth"
        :column="2"
        :footer="false"
        :form-config="printFormConfig"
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
        <el-button
          @click="innerDialogVisible = false"
          style="margin-right: 20px"
        >
          取 消
        </el-button>
        <el-popover placement="top" width="160" v-model="popoverVisible">
          <p style="margin-left: 35px">是否确认打印！</p>
          <div style="text-align: right; margin: 0">
            <el-button @click="popoverVisible = false" style="float: left">
              取 消
            </el-button>
            <NoAPackagePrinterPrinter
              style="float: right"
              :print-data="printData"
              :print-type="printType"
              :print-disable="addPrintDisable"
              :is-list-button="!isListButton"
              @change-innerDialogVisible="changeInnerDialogVisible"
              @before-print="beforePrint"
              @total-number="totalNumber"
            />
          </div>
          <el-button slot="reference" type="primary">打印</el-button>
        </el-popover>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import {
    pageQuery,
    printInnerBox,
    printOuterBox
  } from '@/api/labelManage/c0002Label'
  import { queryAll } from '@/api/material/material'
  import FilterSelect from '@/components/FilterSelect/index.vue'
  import { getDetail } from '@/api/mesCustomMaterialComparison'
  import { formatTimeToStr } from '@/api/tcoRetrospect/labelPrint/labelPrint'
  import NoAPackagePrinterPrinter from '@/components/NoAPackagePrinter/index.vue'
  import dayjs from 'dayjs'

  export default {
    name: 'C0002LabelList',
    components: { NoAPackagePrinterPrinter, FilterSelect },
    data() {
      return {
        printNum: 1,
        pageQuery: pageQuery,
        title: '',
        width: '50%',
        labelWidth: '100px',
        printDisable: true,
        innerDialogVisible: false,
        dialogVisible: false,
        popoverVisible: false,
        isListButton: true,
        materialList: [],
        selectedLabel: [], //选中的数据
        queryFormData: {
          labelType: '',
          pkgId: '',
          isBond: '',
          factoryMaterialNumber: '',
          customMaterialNumber: '',
          labelDateInterval: [],
          createTimeInterval: [],
          createNickname: ''
        },
        printInnerData: {
          labelType: '',
          leedFreeFrom: '',
          destination: '',
          pkgId: '',
          derOr: '',
          factoryMaterialNumber: '',
          customMaterialNumber: '',
          labelDate: '',
          deliveryQuantity: '',
          packageQuantity: '',
          innerBoxQuantity: '',
          minPackagingQuantity: '',
          currentPackage: '',
          totalBoxNumber: '',
          isBond: '',
          printNumber: 1
        },
        tableColumns: [
          {
            label: '标签类别',
            prop: 'labelType',
            enumType: 'C0002_LABEL_TYPE'
          },
          { label: 'Leed Free From', prop: 'leedFreeFrom' },
          { label: 'To', prop: 'destination' },
          { label: 'PKG.ID', prop: 'pkgId', width: 140 },
          { label: 'PURCHASE.PR.DER.OR', prop: 'derOr', width: 100 },
          { label: '厂内料号', prop: 'factoryMaterialNumber' },
          { label: '客户料号', prop: 'customMaterialNumber' },
          { label: '标签日期', prop: 'labelDate', width: 100 },
          { label: '发货数量', prop: 'deliveryQuantity' },
          { label: '整箱数量', prop: 'packageQuantity' },
          { label: '内箱数量', prop: 'innerBoxQuantity' },
          { label: '最小包装数量', prop: 'minPackagingQuantity' },
          { label: '当前箱', prop: 'currentPackage' },
          { label: '总箱数', prop: 'totalBoxNumber' },
          { label: '是否保税', prop: 'isBond', enumType: 'YN' },
          { label: '打印时间', prop: 'createTime' },
          { label: '打印人', prop: 'createUser' }
        ],
        printRules: {
          isBond: [
            { required: true, message: '是否报税不能为空', trigger: 'blur' }
          ],
          leedFreeFrom: [
            {
              required: true,
              message: 'Leed Free From不能为空',
              trigger: 'blur'
            }
          ],
          destination: [
            { required: true, message: 'To不能为空', trigger: 'blur' }
          ],
          derOr: [
            {
              required: true,
              message: 'PURCHASE.PR.DER.OR不能为空',
              trigger: 'blur'
            }
          ],
          factoryMaterialNumber: [
            { required: true, message: '厂内料号不能为空', trigger: 'blur' }
          ],
          customMaterialNumber: [
            { required: true, message: '客户料号不能为空', trigger: 'blur' }
          ],
          labelDate: [
            { required: true, message: '标签日期不能为空', trigger: 'blur' }
          ],
          deliveryQuantity: [
            { required: true, message: '发货总数量不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^(0+)|[^\d]+/
                let numRe = new RegExp(numReg)
                if (numRe.test(value)) {
                  callback(new Error('发货总数量只能输入正整数'))
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ],
          innerBoxQuantity: [
            { required: true, message: '内箱数量不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^(0+)|[^\d]+/
                let numRe = new RegExp(numReg)
                if (numRe.test(value)) {
                  callback(new Error('内箱数量只能输入正整数'))
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ],
          packageQuantity: [
            { required: true, message: '整箱数量不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^(0+)|[^\d]+/
                let numRe = new RegExp(numReg)
                if (numRe.test(value)) {
                  callback(new Error('整箱数量只能输入正整数'))
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ],
          minPackagingQuantity: [
            {
              required: true,
              message: '最小包装数量不能为空',
              trigger: 'blur'
            },
            {
              validator: (rule, value, callback) => {
                let numReg = /^(0+)|[^\d]+/
                let numRe = new RegExp(numReg)
                if (numRe.test(value)) {
                  callback(new Error('最小包装数量只能输入正整数'))
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ],
          printNumber: [
            { required: true, message: '打印份数不能为空', trigger: 'blur' },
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
        }
      }
    },
    computed: {
      queryFormConfig() {
        return [
          {
            itemType: 'select',
            prop: 'labelType',
            placeholder: '标签类别',
            enum: 'C0002_LABEL_TYPE'
          },
          { itemType: 'input', prop: 'pkgId', placeholder: 'PKG.ID' },
          {
            itemType: 'input',
            prop: 'factoryMaterialNumber',
            placeholder: '厂内料号'
          },
          {
            itemType: 'input',
            prop: 'customMaterialNumber',
            placeholder: '客户料号'
          },
          {
            itemType: 'datePicker',
            prop: 'labelDateInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '标签开始时间',
            endPlaceholder: '标签结束时间'
          },
          { itemType: 'input', prop: 'createNickname', placeholder: '打印人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '打印开始时间',
            endPlaceholder: '打印结束时间'
          },
          {
            itemType: 'select',
            prop: 'isBond',
            placeholder: '是否保税',
            enum: 'YN'
          }
        ]
      },
      printFormConfig() {
        if (this.printInnerData.labelType == '1') {
          return [
            {
              itemType: 'select',
              prop: 'factoryMaterialNumber',
              label: '厂内料号',
              hasSlot: true
            },
            {
              itemType: 'input',
              prop: 'customMaterialNumber',
              label: '客户料号',
              placeholder: '请选择厂内料号',
              disabled: true
            },
            {
              itemType: 'datePicker',
              prop: 'labelDate',
              label: '标签日期',
              placeholder: '请选择日期',
              valueFormat: 'yyyy-MM-dd'
            },
            {
              itemType: 'input',
              prop: 'innerBoxQuantity',
              label: '内箱数量',
              placeholder: '请输入'
            },
            {
              itemType: 'input',
              prop: 'printNumber',
              label: '打印份数',
              placeholder: '请输入打印份数'
            }
          ]
        } else {
          return [
            {
              itemType: 'input',
              prop: 'leedFreeFrom',
              label: 'Leed Free From',
              placeholder: '请选择',
              disabled: true
            },
            {
              itemType: 'input',
              prop: 'destination',
              label: 'To',
              disabled: true
            },
            {
              itemType: 'select',
              prop: 'factoryMaterialNumber',
              label: '厂内料号',
              hasSlot: true
            },
            {
              itemType: 'input',
              prop: 'customMaterialNumber',
              label: '客户料号',
              placeholder: '请选择厂内料号',
              disabled: true
            },
            {
              itemType: 'input',
              prop: 'derOr',
              label: 'PURCHASE.PR.DER.OR',
              placeholder: '请输入'
            },
            {
              itemType: 'input',
              prop: 'deliveryQuantity',
              label: '发货总数量',
              placeholder: '请输入发货总数量'
            },
            {
              itemType: 'input',
              prop: 'packageQuantity',
              label: '整箱数量',
              placeholder: '请输入整箱数量'
            },
            {
              itemType: 'input',
              prop: 'minPackagingQuantity',
              label: '最小包装数量',
              placeholder: '请输入最小包装数量'
            },
            {
              itemType: 'datePicker',
              prop: 'labelDate',
              label: '标签日期',
              placeholder: '请选择日期',
              valueFormat: 'yyyy-MM-dd'
            },
            {
              itemType: 'select',
              prop: 'isBond',
              label: '是否保税',
              placeholder: '请选择是否保税',
              enum: 'YN'
            }
          ]
        }
      },
      printData() {
        return {
          labelType: this.printInnerData.labelType,
          customMaterialNumber: this.printInnerData.customMaterialNumber,
          innerBoxQuantity: this.printInnerData.innerBoxQuantity,
          labelDate: formatTimeToStr(this.printInnerData.labelDate, 'yyMMdd'),
          leadFreeFROM: this.printInnerData.leedFreeFrom,
          to: this.printInnerData.destination,
          pkgId: this.printInnerData.pkgId,
          derOr: this.printInnerData.derOr,
          packageQuantity: this.printInnerData.packageQuantity,
          minPackagingQuantity: this.printInnerData.minPackagingQuantity,
          currentPackage: this.printInnerData.currentPackage,
          totalBoxNumber: this.printInnerData.totalBoxNumber,
          isBond: this.printInnerData.isBond,
          printNumber: parseInt(this.printInnerData.printNumber),
          labelDateStr:
            dayjs(this.printInnerData.labelDate).year() +
            '.' +
            dayjs(dayjs(this.printInnerData.labelDate).month() + 1).format(
              'MM'
            ) +
            '.' +
            dayjs(this.printInnerData.labelDate).date()
        }
      },
      printType() {
        if (this.printData.labelType == '1') {
          console.log('C0002LabelInnerBoxMetal')
          return 'C0002LabelInnerBoxMetal'
        } else {
          if (this.printData.isBond == '1') {
            return 'C0002LabelOuterBoxMetal'
          } else {
            return 'C0002LabelOuterBoxNotBondMetal'
          }
        }
      },
      // 当必填字段全部填完后才能打印
      addPrintDisable() {
        if (this.printInnerData.labelType == '1') {
          if (
            this.printInnerData.factoryMaterialNumber &&
            this.printInnerData.customMaterialNumber &&
            this.printInnerData.innerBoxQuantity
          ) {
            return false
          }
        } else {
          if (
            this.printInnerData.factoryMaterialNumber &&
            this.printInnerData.customMaterialNumber &&
            this.printInnerData.derOr &&
            this.printInnerData.deliveryQuantity &&
            this.printInnerData.packageQuantity &&
            this.printInnerData.minPackagingQuantity &&
            this.printInnerData.isBond
          ) {
            return false
          }
        }
        return true
      }
    },
    mounted() {
      this.printInnerData.labelDate = formatTimeToStr(new Date(), 'yyyy-MM-dd')
      this.initMaterialList()
    },
    methods: {
      changeInnerDialogVisible(val) {
        this.innerDialogVisible = val
      },
      initFormData() {
        this.printInnerData.leedFreeFrom = null
        this.printInnerData.destination = null
        this.printInnerData.factoryMaterialNumber = null
        this.printInnerData.customMaterialNumber = null
        this.printInnerData.derOr = null
        this.printInnerData.deliveryQuantity = null
        this.printInnerData.innerBoxQuantity = null
        this.printInnerData.packageQuantity = null
        this.printInnerData.minPackagingQuantity = null
      },
      onBatchHandleInnerOne() {
        this.initFormData()
        this.title = '内箱打印'
        this.printInnerData.labelType = '1'
        this.width = '50%'
        this.labelWidth = '100px'
        this.innerDialogVisible = true
        this.printInnerData.printNumber = 1
      },
      onBatchHandleInnerTwo() {
        this.initFormData()
        this.title = '外箱打印'
        this.printInnerData.labelType = '2'
        this.width = '60%'
        this.labelWidth = '190px'
        this.innerDialogVisible = true
        this.printInnerData.leedFreeFrom = 'KEYIN'
        this.printInnerData.destination = 'MTTAC'
      },
      materialCodeChange() {
        // 查询客户料号
        let params = {
          customId: 'C0002',
          factoryMaterialNumber: this.printInnerData.factoryMaterialNumber
        }
        getDetail(params).then((res) => {
          let detail = res.data
          console.log('detail', detail)
          if (detail && detail.customMaterialNumber) {
            this.printInnerData.customMaterialNumber =
              detail.customMaterialNumber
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
        console.log(val)
        this.selectedLabel = val
        if (this.selectedLabel.length == 1) {
          this.printInnerData.labelType = val[0].labelType
          this.printInnerData.leedFreeFrom = val[0].leedFreeFrom
          this.printInnerData.destination = val[0].destination
          this.printInnerData.factoryMaterialNumber =
            val[0].factoryMaterialNumber
          this.printInnerData.customMaterialNumber = val[0].customMaterialNumber
          this.printInnerData.labelDate = val[0].labelDate
          this.printInnerData.pkgId = val[0].pkgId
          this.printInnerData.derOr = val[0].derOr
          this.printInnerData.innerBoxQuantity = val[0].innerBoxQuantity
          this.printInnerData.packageQuantity = val[0].packageQuantity
          this.printInnerData.minPackagingQuantity = val[0].minPackagingQuantity
          this.printInnerData.currentPackage = val[0].currentPackage
          this.printInnerData.totalBoxNumber = val[0].totalBoxNumber
          this.printInnerData.printNumber = 1
          this.printData.isBond = val[0].isBond
          this.printData.labelDateStr =
            dayjs(val[0].labelDate).year() +
            '.' +
            dayjs(dayjs(val[0].labelDate).month() + 1).format('MM') +
            '.' +
            dayjs(val[0].labelDate).date()

          this.printDisable = false
        } else if (this.selectedLabel.length > 1) {
          this.$message.warning('请选择一条数据进行打印！')
          this.printDisable = true
        } else {
          this.printDisable = true
        }
      },
      async beforePrint(printDataList) {
        if (this.printInnerData.labelType == '1') {
          printInnerBox(this.printInnerData)
        } else {
          await printOuterBox(this.printInnerData).then((res) => {
            for (let i = 0; i < res.data.length; i++) {
              printDataList[i].pkgId = res.data[i].pkgId
              printDataList[i].currentPackage = res.data[i].currentPackage
              printDataList[i].totalBoxNumber = res.data[i].totalBoxNumber
              printDataList[i].packageQuantity = res.data[i].packageQuantity
              printDataList[i].minPackagingQuantity =
                res.data[i].minPackagingQuantity
            }
          })
        }
      },
      totalNumber() {
        // 当打印外箱时，打印份数等于总箱数
        if (this.printInnerData.labelType == '2') {
          this.printInnerData.printNumber = Math.ceil(
            this.printInnerData.deliveryQuantity /
              this.printInnerData.packageQuantity
          )
          this.printData.printNumber = Math.ceil(
            this.printInnerData.deliveryQuantity /
              this.printInnerData.packageQuantity
          )
        }
      }
    }
  }
</script>

<style scoped></style>
