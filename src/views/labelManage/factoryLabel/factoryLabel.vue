<template>
  <div class="common-container">
    <custom-form
      :form-config="formConfig"
      :model="formData"
      :column="3"
      label-width="80px"
      :rules="formDataRules"
      :submit-text="false"
      :reset-text="false"
    >
      <template #factoryMaterialNumber>
        <filter-select
          v-model="formData.factoryMaterialNumber"
          :options="materialList"
          option-label="code"
          option-value="code"
          @change="formChange"
        ></filter-select>
      </template>
      <template #customId>
        <filter-select
          v-model="formData.customId"
          :options="customList"
          option-label="customId"
          option-value="customId"
          :disabled="customIdDsb"
          @change="customChange"
        ></filter-select>
      </template>
      <template #productionLine>
        <filter-select
          v-model="formData.productionLine"
          :options="lineList"
          option-label="name"
          option-value="name"
        ></filter-select>
      </template>
      <!--  @change="productionChange" -->
      <template #dc>
        <el-select
          v-model="selectDcList"
          multiple
          placeholder="请选择"
          @change="dcChange"
          style="width: 100%"
        >
          <el-option
            v-for="item in dcList"
            :key="item.id"
            :label="item.materialCode"
            :value="item.materialCode"
          ></el-option>
        </el-select>
      </template>
      <!--@change="dcChange" -->
      <template #date>
        <el-date-picker style="width: 100%" v-model="formData.date" />
      </template>
      <template #actions>
        <printer
          :print-type="printType"
          :print-data="printData"
          :print-disable="printDisable"
          @before-print="printBeforeToDo"
        />
      </template>
    </custom-form>
  </div>
</template>

<script>
  import Printer from '@/components/Printer'
  import dayjs from 'dayjs'
  import { detail, queryAll } from '@/api/material/material'
  import FilterSelect from '@/components/FilterSelect'
  import {
    getPackageNumberDetail,
    getDetail,
    getDetailByFactoryMaterialNumber
  } from '@/api/mesCustomMaterialComparison'
  import {
    queryAllLine,
    listByFinishedProductMaterialCode,
    getOneByConditions
  } from '@/api/tcoRetrospect/labelPrint/labelPrint'

  export default {
    components: { Printer, FilterSelect },
    name: 'PrintFactoryLabel',
    data() {
      return {
        materialList: [],
        lineList: [],
        dcList: [],
        selectDcList: [],
        printNum: 1,
        formDataRules: {
          factoryMaterialNumber: [
            { required: true, message: '请选择厂内料号', trigger: 'change' }
          ],
          date: [{ required: true, message: '生产日期必填' }],
          quantity: [{ required: true, message: '数量必填' }],
          productionLine: [{ required: true, message: '线别必填' }]
        },
        formData: {
          factoryMaterialNumber: '',
          customMaterialNumber: '',
          customId: '',
          date: '',
          quantity: undefined,
          productionLine: '',
          dc: '',
          count: ''
        },
        labelPrintData: {
          customId: '',
          factoryMaterialNumber: '',
          customMaterialNumber: '',
          today: '',
          quantity: '',
          packageNumber: '',
          productionLine: '',
          dc: ''
        },
        isProject: '',
        customIdDsb: true,
        customList: []
      }
    },
    computed: {
      printType() {
        if (this.isProject === '否') {
          return 'packageLabelTcoNoProject'
        }
        return 'packageLabelTco'
      },
      printDisable() {
        if (!this.formData) {
          return true
        }
        if (
          this.formData.factoryMaterialNumber &&
          this.formData.date &&
          this.formData.quantity &&
          this.formData.customMaterialNumber &&
          this.formData.customId &&
          this.formData.productionLine &&
          this.formData.dc
        ) {
          return false
        }
        return true
      },
      formConfig() {
        return [
          {
            itemType: 'select',
            prop: 'factoryMaterialNumber',
            label: '厂内料号',
            hasSlot: true
          },
          {
            itemType: 'select',
            prop: 'customId',
            label: '客户编码',
            hasSlot: true,
            disabled: false
          },
          {
            itemType: 'input',
            prop: 'customMaterialNumber',
            label: '客户料号',
            disabled: true
          },
          {
            itemType: 'select',
            prop: 'productionLine',
            label: '线别',
            hasSlot: true,
            type: 'String'
          },
          {
            itemType: 'input',
            prop: 'date',
            label: '生产日期',
            placeholder: '选择生产日期',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'quantity',
            label: '数量',
            placeholder: '输入数量',
            type: 'int'
          },
          {
            itemType: 'input',
            prop: 'dc',
            label: 'DC',
            hasSlot: true
          }
          // {
          //   itemType: 'input',
          //   prop: 'count',
          //   label: '领料数',
          //   disabled: true
          // }
        ]
      },
      printData() {
        return {
          customId: this.formData.customId,
          materialCode: this.formData.materialCode,
          customMaterialNumber: this.formData.customMaterialNumber,
          productionLine: this.formData.productionLine,
          today: dayjs().format('YYYY-MM-DD'),
          quantity: this.formData.quantity,
          dc: this.formData.dc
        }
      }
    },
    methods: {
      formChange() {
        this.selectDcList = []
        this.formData.dc = ''
        let data = {
          materialCode: this.formData.factoryMaterialNumber
        }

        detail(data).then((res) => {
          this.isProject = res.data.isProject
        })
        // 查询客户料号
        let params = {
          customId: '',
          factoryMaterialNumber: this.formData.factoryMaterialNumber
        }
        getDetailByFactoryMaterialNumber(params).then((res) => {
          this.customList = res.data
          if (res.data.length > 1) {
            this.customIdDsb = false
            this.formData.customId = ''
            this.formData.customMaterialNumber = ''
          } else {
            this.customIdDsb = true
            let detail = res.data[0]
            if (detail && detail.customMaterialNumber) {
              this.formData.customMaterialNumber = detail.customMaterialNumber
              this.formData.customId = detail.customId
            } else {
              this.formData.customMaterialNumber = ''
              this.customMaterialComparisonNumber = ''
              this.$message({
                type: 'error',
                dangerouslyUseHTMLString: true,
                message:
                  '<h1>厂内料号对应的客户料号不存在，请先添加客户物料对照信息！</h1>'
              })
            }
          }
        })
        let obj = {
          finishedProductMaterialCode: this.formData.factoryMaterialNumber
        }

        listByFinishedProductMaterialCode(obj).then((res) => {
          console.log(res)
          this.dcList = res.data
        })
      },
      customChange() {
        this.customList.forEach((i) => {
          console.log(i)
          if (i.customId == this.formData.customId) {
            this.formData.customMaterialNumber = i.customMaterialNumber
          }
        })
      },
      productionChange() {
        if (
          this.formData.factoryMaterialNumber != '' &&
          this.formData.productionLine != '' &&
          this.formData.dc != ''
        ) {
          let obj = {
            finishedProductMaterialCode: this.formData.factoryMaterialNumber,
            productionLine: this.formData.productionLine,
            materialCode: this.formData.dc
          }

          getOneByConditions(obj).then((res) => {
            this.formData.count = res.data.count
            this.formData.quantity = res.data.count
          })
        }
      },
      dcChange(e) {
        let arr = ''
        e.forEach((item) => {
          arr += item + '/'
        })
        this.formData.dc = arr.substring(0, arr.length - 1)
        // if (
        //   this.formData.factoryMaterialNumber != '' &&
        //   this.formData.productionLine != '' &&
        //   this.formData.dc != ''
        // ) {
        //   let obj = {
        //     finishedProductMaterialCode: this.formData.factoryMaterialNumber,
        //     productionLine: this.formData.productionLine,
        //     materialCode: this.formData.dc
        //   }
        //   getOneByConditions(obj).then((res) => {
        //     console.log(res)
        //     this.formData.count = res.data.count
        //     this.formData.quantity = res.data.count
        //   })
        // }
      },
      initMaterialList() {
        queryAll().then((res) => {
          this.materialList = res.data
        })
      },
      initLineList() {
        queryAllLine().then((res) => {
          this.lineList = res.data
        })
      },

      async printBeforeToDo(printDataList, printNum) {
        let params = {
          factoryMaterialNumber: this.formData.factoryMaterialNumber,
          customMaterialNumber: this.formData.customMaterialNumber,
          customId: this.formData.customId,
          productionDate: this.formData.date,
          productionLine: this.formData.productionLine,
          quantity: this.formData.quantity,
          printNum: printNum,
          dc: this.formData.dc
        }
        await getPackageNumberDetail(params).then((res) => {
          if (res.data) {
            for (let i = 0; i < printNum; i++) {
              printDataList[i].customId = this.formData.customId
              printDataList[i].factoryMaterialNumber =
                this.formData.factoryMaterialNumber
              printDataList[i].customMaterialNumber =
                this.formData.customMaterialNumber
              printDataList[i].productionLine = this.formData.productionLine
              printDataList[i].today = dayjs(this.formData.date).format(
                'YYYY-MM-DD'
              )
              printDataList[i].quantity = this.formData.quantity
              printDataList[i].packageNumber = res.data[i]
              printDataList[i].dc = this.formData.dc
            }
          }
        })
      }
    },
    mounted() {
      this.initMaterialList()
      this.initLineList()
    },
    beforeDestroy() {}
  }
</script>

<style scoped lang="scss"></style>
