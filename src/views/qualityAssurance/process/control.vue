<template>
  <div class="common-container">
    <div class="laser_title">
      <h2>制程条件管制</h2>
    </div>
    <custom-form
      ref="weldForm"
      label-width="100px"
      :form-config="codeRepaintFormData"
      :rules="weldRules"
      :model="codeRepaintData"
      :header="true"
      label-position="right"
      footer-align="center"
    >
      <template #materialCode>
        <filter-select
          :disabled="startReport"
          v-model="codeRepaintData.materialCode"
          :options="materialList"
          option-label="code"
          option-value="code"
          @change="materialCodeChange"
        ></filter-select>
      </template>
      <template #workProcedureCode>
        <filter-select
          :disabled="startReport"
          v-model="codeRepaintData.workProcedureCode"
          :options="procedureList"
          option-label="workProcedureName"
          option-value="workProcedureCode"
          @change="procedureChange"
        ></filter-select>
      </template>
      <template #footer>
        <div style="margin-left: -90px">
          <el-button :disabled="startReport" @click="beginReport">
            开始检验
          </el-button>
          <el-button :disabled="!startReport" @click="stopReport">
            停止检验
          </el-button>
        </div>
      </template>
    </custom-form>
    <el-form :model="checkDataEntities" ref="checkDataEntities" :inline="true">
      <div
        v-for="(item, index) in checkDataEntities.arr"
        :key="index"
        style="width: 100%; display: flex; margin: 0 30px"
      >
        <el-form-item :label="item.description">
          <el-input v-model="item.deviation" disabled></el-input>
        </el-form-item>
        <el-form-item
          label="实测数值1"
          :prop="`arr[${index}][testData1]`"
          :rules="formRules.testData1"
        >
          <el-input
            type="float"
            v-model="item.testData1"
            @change="testDataChange(index)"
          ></el-input>
        </el-form-item>
        <el-form-item
          label="实测数值2"
          :prop="`arr[${index}][testData2]`"
          :rules="formRules.testData2"
        >
          <el-input
            v-model="item.testData2"
            @change="testDataChange(index)"
          ></el-input>
        </el-form-item>
        <el-form-item label="系统判定">
          <el-select v-model="item.result" disabled>
            <el-option label="OK" value="1"></el-option>
            <el-option label="NG" value="0"></el-option>
          </el-select>
          <i
            v-show="item.isShow"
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
    <el-form :model="codeRepaintData" label-width="100px" :inline="true">
      <el-form-item label="最终判定" required>
        <el-radio-group v-model="codeRepaintData.finalResult">
          <el-radio label="1">OK</el-radio>
          <el-radio label="0">NG</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <div style="width: 100%; text-align: center">
      <el-button @click="onAdd('checkDataEntities')">提交</el-button>
    </div>
  </div>
</template>
<script>
  import { queryAll } from '@/api/material/material'
  import { queryAllProcedure } from '@/api/qualityAssurance/sizeControl'
  import FilterSelect from '@/components/FilterSelect'
  import { mapGetters } from 'vuex'
  import { add, queryAllCheckData } from '@/api/qualityAssurance/processRecord'
  export default {
    components: { FilterSelect },
    computed: {
      ...mapGetters({
        username: 'user/username'
      }),
      codeRepaintFormData() {
        return [
          {
            label: '厂内料号',
            itemType: 'input',
            prop: 'materialCode',
            hasSlot: true
          },
          {
            label: '工单号',
            itemType: 'input',
            prop: 'orderId',
            disabled: this.startReport
          },
          {
            label: '管制内容',
            itemType: 'input',
            prop: 'workProcedureCode',
            hasSlot: true
          },
          {
            label: '检验员',
            itemType: 'input',
            prop: 'verifier',
            disabled: this.startReport
          },
          {
            label: '站别',
            itemType: 'input',
            prop: 'stationType',
            disabled: this.startReport
          }
        ]
      }
    },

    data() {
      return {
        lastScanStr: undefined,
        codeRepaintData: {
          materialCode: '',
          orderId: '',
          workProcedureCode: '',
          verifier: '',
          stationType: '',
          finalResult: '1'
        },
        startReport: false,
        reporting: false,
        materialList: [],
        procedureList: [],
        weldRules: {
          materialCode: [
            { required: true, message: '物料编码不能为空', trigger: 'change' }
          ],
          orderId: [
            { required: true, message: '工单号不能为空', trigger: 'change' }
          ],
          workProcedureCode: [
            { required: true, message: '管制内容不能为空', trigger: 'change' }
          ],
          stationType: [
            { required: true, message: '站别不能为空', trigger: 'change' }
          ],
          verifier: [
            { required: true, message: '检验员不能为空', trigger: 'change' }
          ]
        },
        formRules: {
          testData1: [
            { required: true, message: '请输入实测数值1', trigger: 'change' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^\d+(\.\d{1,2})?$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value < 0) {
                  callback(new Error('实测数值1为数字，最多两位小数'))
                } else {
                  callback()
                }
              }
            }
          ],
          testData2: [
            { required: true, message: '请输入实测数值2', trigger: 'change' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^\d+(\.\d{1,2})?$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value < 0) {
                  callback(new Error('实测数值2为数字，最多两位小数'))
                } else {
                  callback()
                }
              }
            }
          ]
        },
        inspectItemList: [],
        checkDataEntities: {
          arr: []
        },
        optionsResult: [
          {
            value: '1',
            label: 'OK'
          },
          {
            value: '0',
            label: 'NG'
          }
        ]
      }
    },
    mounted() {
      this.initMaterialList()
      this.codeRepaintData.verifier = this.username
    },
    methods: {
      stopReport() {
        this.$confirm('确定停止检验吗？', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        })
          .then(() => {
            this.startReport = false
            this.resetData()
          })
          .catch(() => {})
      },
      beginReport() {
        if (!this.codeRepaintData.materialCode) {
          return this.$message.error('选择物料编码!')
        }
        if (!this.codeRepaintData.orderId) {
          return this.$message.error('请输入工单号!')
        }
        if (!this.codeRepaintData.workProcedureCode) {
          return this.$message.error('请选择管制内容!')
        }
        if (!this.codeRepaintData.verifier) {
          return this.$message.error('请输入检验员!')
        }
        if (!this.codeRepaintData.stationType) {
          return this.$message.error('请输入站别!')
        }
        this.startReport = true
      },
      resetData() {
        this.lastScanStr = undefined
        this.reporting = false
      },
      initMaterialList() {
        queryAll().then((res) => {
          this.materialList = res.data
        })
      },
      initProcedureList(code) {
        let data = {
          materialCode: code
        }
        queryAllProcedure(data).then((res) => {
          this.procedureList = res.data
        })
      },
      materialCodeChange(data) {
        this.codeRepaintData.workProcedureCode = ''
        this.initProcedureList(data)
      },
      procedureChange() {
        let data = {
          materialCode: this.codeRepaintData.materialCode,
          workProcedureCode: this.codeRepaintData.workProcedureCode
        }
        queryAllCheckData(data).then((res) => {
          this.checkDataEntities.arr = []
          for (let i = 0; i < res.data.length; i++) {
            this.checkDataEntities.arr.push({
              testData1: '',
              testData2: '',
              result: '',
              deviation:
                res.data[i].specificationValue + '±' + res.data[i].tolerance,
              specificationValue: res.data[i].specificationValue,
              tolerance: res.data[i].tolerance,
              description: res.data[i].description,
              largeNum: res.data[i].specificationValue + res.data[i].tolerance,
              smallNum: res.data[i].specificationValue - res.data[i].tolerance,
              isShow: false
            })
          }
        })
      },
      testDataChange(i) {
        let largeNum = Number(this.checkDataEntities.arr[i].largeNum.toFixed(2))
        let smallNum = Number(this.checkDataEntities.arr[i].smallNum.toFixed(2))
        let num1 = this.checkDataEntities.arr[i].testData1
        let num2 = this.checkDataEntities.arr[i].testData2
        if (num2 && num1) {
          if (
            num1 > largeNum ||
            num1 < smallNum ||
            num2 > largeNum ||
            num2 < smallNum
          ) {
            this.checkDataEntities.arr[i].result = '0'
            this.checkDataEntities.arr[i].isShow = true
          } else {
            this.checkDataEntities.arr[i].result = '1'
            this.checkDataEntities.arr[i].isShow = false
          }
        }
      },
      //提交
      async onAdd(formName) {
        if (!this.startReport) {
          return this.$message.error('请先开始检验')
        }
        for (let i = 0; i < this.checkDataEntities.arr.length; i++) {
          if (
            !this.checkDataEntities.arr[i].testData1 ||
            !this.checkDataEntities.arr[i].testData2
          ) {
            return this.$message.error('请输入实测数值')
          }
        }
        let data = this.codeRepaintData
        data.checkDataEntities = this.checkDataEntities.arr
        this.$refs[formName].validate((valid) => {
          if (valid) {
            add(data).then((res) => {
              return this.$message.success('提交成功')
            })
          } else {
            return false
          }
        })
      }
    }
  }
</script>

<style scoped>
  .laser_title {
    margin-top: -15px;
  }
</style>
