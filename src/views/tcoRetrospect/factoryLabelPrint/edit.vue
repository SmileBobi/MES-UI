<template>
  <div class="common-container">
    <custom-form
      ref="form"
      :form-config="formConfig"
      :model="labelPrintData"
      :rules="labelPrintFormRules"
      label-width="120px"
      footer-align="center"
      :submitText="false"
      :reset-text="false"
      :column="3"
    >
      <template #factoryMaterialCode>
        <filter-select
          v-model="labelPrintData.factoryMaterialCode"
          :options="materialList"
          option-label="code"
          option-value="code"
        ></filter-select>
      </template>
      <!-- <template #machineType>
        <filter-select
          v-model="labelPrintData.machineType"
          :options="machineTypeList"
          option-label="name"
          option-value="name"
        ></filter-select>
      </template> -->
      <template #count>
        <el-input v-model="labelPrintData.count"/>
      </template>
      <template #productionLine>
        <filter-select
          v-model="labelPrintData.productionLine"
          :options="lineList"
          option-label="name"
          option-value="name"
        ></filter-select>
      </template>
      <template #classes>
        <el-input v-model="labelPrintData.classes" :disabled="true"></el-input>
      </template>
      <template #fullInspection>
        <el-input v-model="labelPrintData.fullInspection"/>
      </template>
      <template #visualInspection>
        <el-input v-model="labelPrintData.visualInspection"/>
      </template>
      <template #gng>
        <el-input v-model="labelPrintData.gng"/>
      </template>
      <template #equipmentId>
        <filter-select
          v-model="labelPrintData.equipmentId"
          :options="equipmentList"
          option-label="equipmentId"
          option-value="equipmentId"
        ></filter-select>
      </template>
      <template #dc>
        <el-input v-model="labelPrintData.dc"/>
      </template>
      <template #printTime>
        <el-date-picker
          style="width: 100%"
          v-model="labelPrintData.printTime"
          :disabled="true"
        />
      </template>
      <template #actions>
        <printer
          :print-type="printType"
          :print-data="printData"
          :print-disable="printDisable"
          @before-print="printBeforeToDo"
          style="margin-right: 295px"
        />
      </template>
    </custom-form>
  </div>
</template>

<script>
import {
  add,
  formatTimeToStr,
  getNextPackageCode
} from '@/api/tcoRetrospect/factoryLabelPrint/factoryLabelPrint'
import Printer from '@/components/Printer'
import {queryAll} from '@/api/material/material'
import FilterSelect from '@/components/FilterSelect'
import {allMachineType} from '@/api/machineType'
import {getClasses} from '@/api/tcoRetrospect/feeding/feeding'
import {queryAllLine} from '@/api/tcoRetrospect/labelPrint/labelPrint'
import {parseTime} from '@/utils'
import {listAvailable} from '@/api/equipment'

export default {
  name: 'FactoryLabelPrint',
  components: {Printer, FilterSelect},
  data() {
    return {
      materialList: [],
      machineTypeList: [],
      lineList: [],
      equipmentList: [],
      labelPrintFormRules: {
        factoryMaterialCode: [
          {required: true, message: '请选择', trigger: 'change'}
        ],
        machineType: [{required: true, message: '机种必填'}],
        count: [{required: true, message: '数量必填'}],
        productionLine: [
          {required: true, message: '线别必填', trigger: 'change'}
        ],
        classes: [{required: true, message: '班别必填'}],
        fullInspection: [{required: true, message: '全检必填'}],
        visualInspection: [{required: true, message: '目检必填'}],
        gng: [{required: true, message: 'GNG必填'}],
        // equipmentId: [{required: true, message: '设备编码必填'}],
        dc: [{required: true, message: 'DC必填'}],
        printTime: [{required: true, message: '日期必填'}]
      },
      labelPrintData: {
        factoryMaterialCode: '',
        machineType: '',
        count: '',
        productionLine: '',
        classes: '',
        fullInspection: '',
        visualInspection: '',
        gng: '',
        // equipmentId: '',
        dc: '',
        printTime: '',
        packageCode: ''
      }
    }
  },
  computed: {
    formConfig() {
      return [
        {itemType: 'title', value: 'TCO厂内标签打印'},
        {
          itemType: 'select',
          prop: 'factoryMaterialCode',
          label: '成品料号',
          hasSlot: true
        },
        // {
        //   itemType: 'select',
        //   prop: 'machineType',
        //   label: '机种',
        //   hasSlot: true
        // },
        // {
        //   itemType: 'select',
        //   prop: 'equipmentId',
        //   label: '设备编码',
        //   hasSlot: true,
        //   type: 'String'
        // },
        {
          itemType: 'input',
          prop: 'dc',
          label: 'DC',
          hasSlot: true,
          type: 'String'
        },
        {itemType: 'input', prop: 'count', label: '数量', type: 'int'},
        {
          itemType: 'select',
          prop: 'productionLine',
          label: '线别',
          hasSlot: true,
          type: 'String'
        },
        {itemType: 'select', prop: 'classes', label: '班别', hasSlot: true},
        {
          itemType: 'input',
          prop: 'printTime',
          label: '日期',
          hasSlot: true
        },
        {
          itemType: 'input',
          prop: 'fullInspection',
          label: '全检',
          hasSlot: true,
          type: 'String'
        },
        {
          itemType: 'input',
          prop: 'visualInspection',
          label: '目检',
          hasSlot: true,
          type: 'String'
        },
        {
          itemType: 'input',
          prop: 'gng',
          label: 'GNG',
          hasSlot: true,
          type: 'String'
        }
      ]
    },
    printDisable() {
      // if (
      //   this.labelPrintData.factoryMaterialCode &&
      //   this.labelPrintData.count &&
      //   this.labelPrintData.productionLine &&
      //   this.labelPrintData.classes &&
      //   this.labelPrintData.printTime &&
      //   this.labelPrintData.fullInspection &&
      //   this.labelPrintData.visualInspection &&
      //   this.labelPrintData.gng &&
      //   this.labelPrintData.equipmentId &&
      //   this.labelPrintData.dc
      // ) {
      //   return false
      // }
      if (
        this.labelPrintData.factoryMaterialCode &&
        this.labelPrintData.count &&
        this.labelPrintData.productionLine &&
        this.labelPrintData.classes &&
        this.labelPrintData.printTime &&
        this.labelPrintData.fullInspection &&
        this.labelPrintData.visualInspection &&
        this.labelPrintData.gng &&
        this.labelPrintData.dc
      ) {
        return false
      }
      return true
    },
    printType() {
      return 'tcoFactoryLabelPrint'
    },
    printData() {
      return {
        machineType: this.labelPrintData.factoryMaterialCode,
        count: this.labelPrintData.count,
        today: formatTimeToStr(this.labelPrintData.printTime, 'yyyy-MM-dd'),
        productionLine: this.labelPrintData.productionLine,
        classes: this.labelPrintData.classes,
        fullInspection: this.labelPrintData.fullInspection,
        visualInspection: this.labelPrintData.visualInspection,
        gng: this.labelPrintData.gng,
        // equipmentId: this.labelPrintData.equipmentId,
        dc: this.labelPrintData.dc
      }
    }
  },
  mounted() {
    // 初始化页面数据
    this.intiLabelPrintData()
    this.initMaterialList()
    this.initEquipmentList()
    this.initLineList()
  },
  methods: {
    intiLabelPrintData() {
      //当前时间-8小时
      let date = new Date().getTime() - 8 * 60 * 60 * 1000
      this.labelPrintData.printTime = parseTime(date, '{y}-{m' + '}-{d}') //格式化日期并赋值
      getClasses().then((res) => {
        this.labelPrintData.classes = res.data
      })
    },
    initMaterialList() {
      queryAll().then((res) => {
        this.materialList = res.data
      })
    },
    // initMachineTypeList() {
    //   allMachineType().then((res) => {
    //     this.machineTypeList = res.data
    //   })
    // },
    initLineList() {
      queryAllLine().then((res) => {
        this.lineList = res.data
      })
    },
    initEquipmentList() {
      listAvailable().then((res) => {
        this.equipmentList = res.data
      })
    },
    async printBeforeToDo(printDataList, printNum) {
      let params = {
        printTime: formatTimeToStr(
          this.labelPrintData.printTime,
          'yyyy-MM-dd'
        ),
        factoryMaterialCode: this.labelPrintData.factoryMaterialCode,
        productionLine: this.labelPrintData.productionLine,
        dc: this.labelPrintData.dc,
        count: this.labelPrintData.count
      }
      await getNextPackageCode(params).then((res) => {
        if (res.data) {
          this.labelPrintData.packageCode = res.data
          for (let i = 0; i < printNum; i++) {
            printDataList[i].packageCode = res.data
          }
        }
      })
      console.log('this.labelPrintData===>', this.labelPrintData)
      this.save(this.labelPrintData)
    },
    save(labelPrintData) {
      // 处理参数
      let params = {
        factoryMaterialCode: labelPrintData.factoryMaterialCode,
        machineType: labelPrintData.factoryMaterialCode,
        count: labelPrintData.count,
        printTime: labelPrintData.printTime,
        productionLine: labelPrintData.productionLine,
        classes: labelPrintData.classes,
        fullInspection: labelPrintData.fullInspection,
        visualInspection: labelPrintData.visualInspection,
        gng: labelPrintData.gng,
        // equipmentId: labelPrintData.equipmentId,
        dc: labelPrintData.dc,
        packageCode: labelPrintData.packageCode
      }
      return add(params)
    }
  }
}
</script>

<style scoped></style>
