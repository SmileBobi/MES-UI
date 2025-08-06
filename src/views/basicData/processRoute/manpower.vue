<!--工艺路线编辑详情页-->
<template>
  <div>
    <div>
      <h2>计算人力</h2>
    </div>
    <div>
      <h3>基本信息</h3>
      <el-form
        :model="choiceForm"
        :rules="formRules"
        ref="choiceForm"
        label-width="100px"
      >
        <el-row>
          <el-col :span="8">
            <el-form-item label="工时版本">
              <el-select
                v-model="choiceForm.version"
                placeholder="请选择"
                style="width: 100%"
                @change="changeVersion()"
              >
                <el-option
                  v-for="item in editionOptions"
                  :key="item.version"
                  :label="item.version"
                  :value="item.version"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="物料编号">
              <el-input
                v-model="choiceForm.materialCode"
                :disabled="true"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="工时状态">
              <el-select
                v-model="choiceForm.status"
                placeholder="请选择"
                :disabled="true"
                style="width: 100%"
              >
                <el-option
                  v-for="item in statusOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="创建人">
              <el-input
                v-model="choiceForm.createUser"
                :disabled="true"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="创建时间">
              <el-input
                v-model="choiceForm.createTime"
                :disabled="true"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="审核人">
              <el-input
                v-model="choiceForm.auditUser"
                :disabled="true"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="审核时间">
              <el-input
                v-model="choiceForm.auditTime"
                :disabled="true"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <div>
      <h3>瓶颈工站</h3>
      <el-input
        style="width: 30%"
        disabled
        v-model="choiceForm.bottleneckProcess"
      ></el-input>
    </div>
    <div>
      <h3>工序明细</h3>
    </div>
    <div>
      <el-form :inline="true" class="demo-form-inline">
        <el-form-item label="总需求量">
          <el-input v-model="demand" placeholder="总需求量"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="query()">查询</el-button>
        </el-form-item>
        <el-form-item label="标准总人力">
          <el-input
            v-model="manPowerTotal"
            placeholder="标准总人力"
            disabled
          ></el-input>
        </el-form-item>
      </el-form>
    </div>
    <div class="div-curd-table-class">
      <div class="div-table">
        <el-table
          :data="tableForm.tableData"
          ref="table"
          tooltip-effect="dark"
          style="width: 100%"
        >
          <el-table-column label="序号" align="center" width="50">
            <template slot-scope="scope">
              <p>{{ scope.$index + 1 }}</p>
            </template>
          </el-table-column>
          <el-table-column label="工序编码" align="center">
            <template slot-scope="scope">
              <p>
                {{ scope.row.workProcedureCode }}
              </p>
            </template>
          </el-table-column>
          <el-table-column label="工序名称" align="center">
            <template slot-scope="scope">
              <p>
                {{ scope.row.workProcedureName }}
              </p>
            </template>
          </el-table-column>

          <el-table-column label="标准工时" align="center">
            <template slot-scope="scope">
              <p>
                {{ scope.row.manHourNum }}
              </p>
            </template>
          </el-table-column>
          <el-table-column label="标准产能" align="center">
            <template slot-scope="scope">
              <p>
                {{ scope.row.capacityNum }}
              </p>
            </template>
          </el-table-column>
          <el-table-column label="标准人力" align="center">
            <template slot-scope="scope">
              <p>
                {{ scope.row.manPower }}
              </p>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
    <div class="footer_div">
      <el-row class="btn_row">
        <el-button @click="back">
          {{ operation === 'edit' ? '取消' : '返回' }}
        </el-button>
      </el-row>
    </div>
  </div>
</template>

<script>
  import { getManHourByMaterialCode } from '@/api/processRoute/manHour'
  import { add } from '@/api/processRoute/manpower'

  export default {
    data() {
      return {
        checkbox: false,
        operation: '',
        selectlistRow: [],
        editionOptions: [],
        choiceForm: {
          auditTime: '',
          createTime: '',
          createUser: '',
          auditUser: '',
          materialCode: '',
          status: '',
          version: '',
          bottleneckProcess: ''
        },
        formRules: {},
        statusOptions: [
          { label: '未审核', value: 1 },
          { label: '送审中', value: 2 },
          { label: '已审核', value: 3 },
          { label: '已作废', value: 4 }
        ],
        tableForm: {
          tableData: []
        },
        tableRules: {
          manHourNum: [
            { required: true, message: '不能为空', trigger: 'blur' }
          ],
          capacityNum: [
            { required: true, message: '不能为空', trigger: 'blur' }
          ]
        },
        demand: '',
        manPowerTotal: ''
      }
    },
    mounted() {
      this.init(this.$route.query)
    },
    methods: {
      changeVersion() {
        for (let i = 0; i < this.editionOptions.length; i++) {
          if (this.choiceForm.version == this.editionOptions[i].version) {
            this.choiceForm.auditTime = this.editionOptions[i].auditTime
            this.choiceForm.auditUser = this.editionOptions[i].auditUser
            this.choiceForm.createTime = this.editionOptions[i].createTime
            this.choiceForm.createUser = this.editionOptions[i].createUser
            this.choiceForm.materialCode = this.editionOptions[i].materialCode
            this.choiceForm.status = this.editionOptions[i].status
            this.choiceForm.bottleneckProcess =
              this.editionOptions[i].bottleneckProcess
          }
        }
      },
      //初始化
      init(data) {
        this.operation = data.type
        let jsonData = { ...JSON.parse(data.data) }
        //工艺路线工序
        let params = {
          materialCode: jsonData.materialCode
        }
        getManHourByMaterialCode(params).then((res) => {
          if (res.success) {
            if (res.data.length == 1) {
              this.choiceForm = res.data[0]
            } else {
              this.editionOptions = res.data
            }
          }
        })
      },
      query() {
        if (!this.choiceForm.version) {
          return this.$message.error('请选择版本编码！')
        }
        if (!this.demand) {
          return this.$message.error('请输入总需求量！')
        }
        let data = {
          materialCode: this.choiceForm.materialCode,
          version: this.choiceForm.version,
          demand: this.demand
        }
        add(data).then((res) => {
          console.log(res)
          this.tableForm.tableData = res.data.manHourCalculationList
          this.manPowerTotal = res.data.manPowerTotal
        })
      },
      //提交
      submitForm() {
        this.$refs['tableForm'].validate((valid) => {
          if (valid) {
            this.addVersion = ''
            this.dialogVisible = true
          } else {
            console.log('error submit!!')
            return false
          }
        })
      },
      back() {
        // this.$router.go(-1); //返回上一层
        this.$router.push('processRoute')
      }
    }
  }
</script>

<style>
  .div-curd-table-class {
    margin-top: 20px;
  }

  .footer_div {
    margin-top: 30px;
  }

  .btn_div {
    margin-bottom: 10px;
  }
</style>
