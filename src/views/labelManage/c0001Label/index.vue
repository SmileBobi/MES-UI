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
          打印内箱：金属标签
        </el-button>
        <el-button style="margin-left: 10px" @click="onBatchHandleInnerTwo">
          打印内箱：金属+PI标签
        </el-button>
        <el-button style="margin-left: 10px" @click="onBatchHandleInnerThree">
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
        <template v-slot:partNo="scope">
          <el-select
            v-model="printInnerData.partNo"
            placeholder="请选择"
            v-if="printInnerData.labelType == '1'"
            style="width: 100%"
          >
            <el-option
              v-for="item in PART_NO"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
          <el-select
            v-model="printInnerData.partNo"
            placeholder="请选择"
            v-else
            style="width: 100%"
          >
            <el-option
              v-for="item in PART_NO_PI"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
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
            />
          </div>
          <el-button slot="reference" type="primary">打印</el-button>
        </el-popover>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import { pageQuery, print } from '@/api/labelManage/c0001Label'
  import { queryAll } from '@/api/material/material'
  import FilterSelect from '@/components/FilterSelect/index.vue'
  import { getDetail } from '@/api/mesCustomMaterialComparison'
  import { formatTimeToStr } from '@/api/tcoRetrospect/labelPrint/labelPrint'
  import NoAPackagePrinterPrinter from '@/components/NoAPackagePrinter/index.vue'

  export default {
    name: 'C0001LabelList',
    components: { NoAPackagePrinterPrinter, FilterSelect },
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
          partNo: '',
          factoryMaterialNumber: '',
          customMaterialNumber: '',
          labelDateInterval: [],
          createTimeInterval: [],
          createNickname: ''
        },
        printInnerData: {
          customId: 'C0001',
          labelType: '',
          partNo: '',
          origin: 'Yinke',
          destination: '',
          factoryMaterialNumber: '',
          customMaterialNumber: '',
          labelDate: '',
          quantity: '',
          printNumber: 1
        },
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '标签类别', prop: 'labelType', enumType: 'SEARCH_TYPE' },
          { label: 'From', prop: 'origin' },
          { label: 'To', prop: 'destination' },
          { label: 'Part No', prop: 'partNo' },
          { label: '厂内料号', prop: 'factoryMaterialNumber' },
          { label: '客户料号', prop: 'customMaterialNumber' },
          { label: '标签日期', prop: 'labelDate' },
          { label: '数量', prop: 'quantity' },
          { label: '流水号', prop: 'serialNumber' },
          { label: '打印时间', prop: 'createTime' },
          { label: '打印人', prop: 'createUser' }
        ],
        printRules: {
          partNo: [
            { required: true, message: 'partNo不能为空', trigger: 'blur' }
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
          quantity: [
            { required: true, message: '数量不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^(0+)|[^\d]+/
                let numRe = new RegExp(numReg)
                if (numRe.test(value)) {
                  callback(new Error('数量只能输入正整数'))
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
        },
        PART_NO: [
          { label: 'MF202', value: 'MF202' },
          { label: 'NB109', value: 'NB109' },
          { label: 'NI', value: 'NI' },
          { label: 'SUS', value: 'SUS' }
        ],
        PART_NO_PI: [
          { label: 'CU+coeylay', value: 'CU+coeylay' },
          { label: 'NI+coeylay', value: 'NI+coeylay' },
          { label: 'MF202+coeylay', value: 'MF202+coeylay' },
          { label: 'NB109+coeylay', value: 'NB109+coeylay' }
        ]
      }
    },
    computed: {
      queryFormConfig() {
        return [
          {
            itemType: 'select',
            prop: 'labelType',
            placeholder: '标签类别',
            enum: 'LABEL_TYPE'
          },
          {
            itemType: 'select',
            prop: 'partNo',
            placeholder: 'partNo',
            enum: 'SEARCH_TYPE'
          },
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
          }
        ]
      },
      printInnerOneFormConfig() {
        if (this.printInnerData.labelType != '3') {
          return [
            {
              itemType: 'input',
              prop: 'origin',
              label: 'From',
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
              prop: 'partNo',
              label: 'PART NO',
              placeholder: '请选择',
              hasSlot: true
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
              itemType: 'datePicker',
              prop: 'labelDate',
              label: '标签日期',
              placeholder: '请选择日期',
              valueFormat: 'yyyy-MM-dd'
            },
            {
              itemType: 'input',
              prop: 'quantity',
              label: '数量',
              placeholder: ''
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
              prop: 'origin',
              label: 'From',
              placeholder: '请选择',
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
              itemType: 'datePicker',
              prop: 'labelDate',
              label: '标签日期',
              placeholder: '请选择日期',
              valueFormat: 'yyyy-MM-dd'
            },
            {
              itemType: 'input',
              prop: 'quantity',
              label: '数量',
              placeholder: ''
            },
            {
              itemType: 'input',
              prop: 'printNumber',
              label: '打印份数',
              placeholder: '请输入打印份数'
            }
          ]
        }
      },
      printData() {
        return {
          softCardNO: 'E325658 94V-0',
          customId: this.printInnerData.customId,
          labelType: this.printInnerData.labelType,
          partNo: this.printInnerData.partNo,
          origin: this.printInnerData.origin,
          destination: this.printInnerData.destination,
          factoryMaterialNumber: this.printInnerData.factoryMaterialNumber,
          customMaterialNumber: this.printInnerData.customMaterialNumber,
          labelDate: this.printInnerData.labelDate,
          quantity: parseInt(this.printInnerData.quantity),
          printNumber: parseInt(this.printInnerData.printNumber),
          qrCode: ''
        }
      },
      printType() {
        if (this.printData.labelType == '1') {
          return 'C0001LabelInnerOneBoxMetal'
        } else if (this.printData.labelType == '2') {
          return 'C0001LabelInnerTwoBoxMetal'
        } else {
          return 'C0001LabelOuterBoxMetal'
        }
      },
      // 当必填字段全部填完后才能打印
      addPrintDisable() {
        if (this.printInnerData.labelType != '3') {
          if (
            this.printInnerData.partNo &&
            this.printInnerData.factoryMaterialNumber &&
            this.printInnerData.customMaterialNumber &&
            this.printInnerData.quantity
          ) {
            return false
          }
        } else {
          if (
            this.printInnerData.factoryMaterialNumber &&
            this.printInnerData.customMaterialNumber &&
            this.printInnerData.quantity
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
      onBatchHandleInnerOne() {
        this.title = '打印内箱：金属标签'
        this.printInnerData.labelType = '1'
        this.innerDialogVisible = true
        this.printInnerData.destination = 'Celxpert'
      },
      onBatchHandleInnerTwo() {
        this.title = '打印内箱：金属+PI标签'
        this.printInnerData.labelType = '2'
        this.innerDialogVisible = true
        this.printInnerData.destination = 'Celxpert'
      },
      onBatchHandleInnerThree() {
        this.title = '打印外箱标签'
        this.printInnerData.labelType = '3'
        this.innerDialogVisible = true
      },
      materialCodeChange() {
        // 查询客户料号
        let params = {
          customId: this.printInnerData.customId,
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
          this.printInnerData.partNo = val[0].partNo
          this.printInnerData.origin = val[0].origin
          this.printInnerData.destination = val[0].destination
          this.printInnerData.factoryMaterialNumber =
            val[0].factoryMaterialNumber
          this.printInnerData.customMaterialNumber = val[0].customMaterialNumber
          this.printInnerData.labelDate = val[0].labelDate
          this.printInnerData.quantity = val[0].quantity
          this.printInnerData.printNumber = 1
          this.printData.qrCode = val[0].serialNumber

          this.printDisable = false
        } else if (this.selectedLabel.length > 1) {
          this.$message.warning('请选择一条数据进行打印！')
          this.printDisable = true
        } else {
          this.printDisable = true
        }
      },
      async beforePrint(printDataList) {
        await print(this.printInnerData).then((res) => {
          for (let i = 0; i < res.data.length; i++) {
            printDataList[i].qrCode = res.data[i]
          }
        })
      }
    }
  }
</script>

<style scoped></style>
