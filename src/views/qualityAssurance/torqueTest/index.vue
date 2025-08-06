<template>
  <div class="common-container">
    <custom-form
      ref="weldForm"
      label-width="100px"
      :form-config="weldFormConfig"
      :model="weldFormData"
      label-position="right"
      footer-align="center"
      :rules="weldRules"
    >
      <template #materialCode>
        <filter-select
          v-model="weldFormData.materialCode"
          :options="materialList"
          option-label="code"
          option-value="code"
          @change="materialChange()"
          :disabled="startReport"
        ></filter-select>
      </template>

      <template #produceCode>
        <filter-select
          v-model="weldFormData.produceCode"
          :options="procedureList"
          option-label="workProcedureName"
          option-value="workProcedureCode"
          @change="produceChange()"
          :disabled="startReport"
        ></filter-select>
      </template>
      <template #standard>
        <filter-select
          v-model="weldFormData.standard"
          :options="standardList"
          option-label="standard"
          option-value="standard"
          @change="standardChange()"
          :disabled="startReport"
        ></filter-select>
      </template>
      <template #footer>
        <el-button :disabled="startReport" @click="beginReport">
          开始录入
        </el-button>
        <el-button :disabled="!startReport" @click="stopReport">
          结束录入
        </el-button>
      </template>
    </custom-form>

    <el-form
      label-width="80px"
      v-show="startReport"
      :rules="weldRules"
      :model="weldFormData"
    >
      <div v-for="(item, index) in weldFormData.testValues" :key="index">
        <el-form-item
          :label="'X' + (index + 1)"
          :required="index < weldFormData.testValues.length - 1"
        >
          <el-input
            style="width: 30%"
            v-model="weldFormData.testValues[index]"
            @change="testValuesChange(item, index)"
          ></el-input>
          <i
            v-show="tips[index].isShow"
            class="el-icon-warning"
            style="
              color: red;
              margin-left: 10px;
              font-size: 20px;
              margin-top: auto;
            "
          ></i>
        </el-form-item>
      </div>
    </el-form>

    <div style="text-align: center" v-show="startReport">
      <el-button type="primary" @click="submit()">提交</el-button>
    </div>
  </div>
</template>
<script>
  import scan from '@/utils/scan'
  import { add } from '@/api/qualityAssurance/torqueTest'
  import { queryAll } from '@/api/material/material'
  import FilterSelect from '@/components/FilterSelect'
  import { mapGetters } from 'vuex'
  import {
    queryAllProcedure,
    listByMaterialCodeAndProduceCode,
    getTorsionOne
  } from '@/api/qualityAssurance/torqueControl'
  export default {
    components: { FilterSelect },
    computed: {
      ...mapGetters({
        equipmentId: 'user/equipmentId'
      }),
      weldFormConfig() {
        return [
          { itemType: 'title', value: '扭力测试' },
          {
            label: '物料编码',
            itemType: 'input',
            prop: 'materialCode',
            hasSlot: true
          },
          {
            itemType: 'select',
            prop: 'produceCode',
            label: '制造站别',
            hasSlot: true
          },
          {
            itemType: 'select',
            prop: 'standard',
            label: '标准名称',
            hasSlot: true
          },
          {
            prop: 'norms',
            label: '规格',
            itemType: 'input',
            disabled: true
          },
          {
            prop: 'normsUpperLimit',
            label: '规格上限',
            itemType: 'input',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'normsCore',
            label: '规格中心',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'normsLowerLimit',
            label: '规格下限',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'productionUnit',
            label: '生产单位',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'machineNumber',
            label: '机器编号',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'inspector',
            label: '检验员',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'samplingQuantity',
            label: '抽样数量',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'tcoDc',
            label: 'TCO DC'
          }
        ]
      }
    },
    data() {
      return {
        materialList: [],
        procedureList: [],
        standardList: [],
        weldFormData: {
          materialCode: '',
          produceCode: '',
          standard: '',
          norms: '',
          normsUpperLimit: '',
          normsCore: '',
          normsLowerLimit: '',
          productionUnit: '',
          machineNumber: '',
          inspector: '',
          samplingQuantity: '',
          tcoDc: '',
          testValues: []
        },
        startReport: false,
        weldRules: {
          materialCode: [
            { required: true, message: '物料编号必填', trigger: 'blur' }
          ],
          produceCode: [
            { required: true, message: '制造站别必填', trigger: 'blur' }
          ],
          standard: [
            { required: true, message: '标准名称必填', trigger: 'blur' }
          ],
          tcoDc: [{ required: true, message: 'TCO DC必填', trigger: 'blur' }]
          // testValues: [
          //   { required: true, message: '请输入实测数值2', trigger: 'change' },
          //   {
          //     validator: (rule, value, callback) => {
          //       let numReg = /^\d+(\.\d{1,2})?$/
          //       let numRe = new RegExp(numReg)
          //       if (!numRe.test(value) || value < 0) {
          //         callback(new Error('实测数值2为数字，最多两位小数'))
          //       } else {
          //         callback()
          //       }
          //     }
          //   }
          // ]
        },
        tips: []
      }
    },

    mounted() {
      this.initMaterialList()
    },
    beforeDestroy() {
      scan.unSub()
    },
    methods: {
      initMaterialList() {
        queryAll().then((res) => {
          this.materialList = res.data
        })
      },
      materialChange() {
        this.weldFormData.produceCode = ''
        this.weldFormData.standard = ''
        let data = {
          materialCode: this.weldFormData.materialCode
        }
        queryAllProcedure(data).then((res) => {
          this.procedureList = res.data
        })
      },
      produceChange() {
        this.weldFormData.standard = ''
        let data = {
          materialCode: this.weldFormData.materialCode,
          produceCode: this.weldFormData.produceCode
        }
        listByMaterialCodeAndProduceCode(data).then((res) => {
          this.standardList = res.data
        })
      },
      standardChange() {
        let data = {
          materialCode: this.weldFormData.materialCode,
          produceCode: this.weldFormData.produceCode,
          standard: this.weldFormData.standard
        }
        getTorsionOne(data).then((res) => {
          this.weldFormData.norms = res.data.norms
          this.weldFormData.normsUpperLimit = res.data.normsUpperLimit
          this.weldFormData.normsCore = res.data.normsCore
          this.weldFormData.normsLowerLimit = res.data.normsLowerLimit
          this.weldFormData.productionUnit = res.data.productionUnit
          this.weldFormData.machineNumber = res.data.machineNumber
          this.weldFormData.inspector = res.data.inspector
          this.weldFormData.samplingQuantity = res.data.samplingQuantity
          let i = Number(res.data.samplingQuantity)
          this.weldFormData.testValues = []
          this.tips = []
          for (let j = 0; j < i; j++) {
            this.weldFormData.testValues.push('')
            this.tips.push({ isShow: false })
          }
        })
      },
      beginReport() {
        if (!this.weldFormData.materialCode) {
          return this.$message.error('请选择物料')
        }
        if (!this.weldFormData.produceCode) {
          return this.$message.error('请选择制造站别')
        }
        if (!this.weldFormData.standard) {
          return this.$message.error('请选择扭力标准')
        }
        if (!this.weldFormData.tcoDc) {
          return this.$message.error('请输入TCO DC')
        }
        this.startReport = !this.startReport
      },
      stopReport() {
        this.startReport = !this.startReport
      },
      submit() {
        if (!this.startReport) {
          return this.$message.error('请先开始录入')
        }
        for (let j = 0; j < this.weldFormData.testValues.length - 1; j++) {
          if (this.weldFormData.testValues[j] == '') {
            return this.$message.error('请输入抽样')
          }
        }
        let data = this.weldFormData
        console.log(data)
        add(data).then((res) => {
          this.$message.success('添加成功')
        })
      },
      testValuesChange(item, i) {
        let normsUpperLimit = this.weldFormData.normsUpperLimit //上限
        let normsLowerLimit = this.weldFormData.normsLowerLimit //下限
        if (item > normsUpperLimit || item < normsLowerLimit) {
          this.tips[i].isShow = true
        } else {
          this.tips[i].isShow = false
        }
      }
    }
  }
</script>
