<!--工艺路线编辑详情页-->
<template>
  <div>
    <div>
      <h2>调整工时/产能</h2>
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
      <el-input style="width: 30%" disabled v-model="bottleneck"></el-input>
    </div>
    <div>
      <h3>工序明细</h3>
    </div>
    <div class="div-curd-table-class">
      <div class="div-table">
        <el-form
          :model="tableForm"
          :rules="tableRules"
          ref="tableForm"
          label-width="0"
          class="demo-ruleForm"
        >
          <el-table
            :data="tableForm.tableData"
            ref="table"
            tooltip-effect="dark"
            style="width: 100%"
            @selection-change="selectRow"
            :row-class-name="tableRowClassName"
          >
            <el-table-column
              type="selection"
              width="45"
              align="center"
              fixed="left"
              disabled
            ></el-table-column>
            <el-table-column label="序号" align="center" width="50">
              <template slot-scope="scope">
                <p>{{ (scope.$index + 1) * 10 }}</p>
              </template>
            </el-table-column>
            <el-table-column label="工序名称" align="center">
              <template slot-scope="scope">
                <p>
                  {{
                    scope.row.workProcedureCode +
                    '/' +
                    scope.row.workProcedureName
                  }}
                </p>
              </template>
            </el-table-column>
            <el-table-column label="扫码报工" align="center" width="100">
              <template slot-scope="scope">
                <el-checkbox
                  v-model="scope.row.workReport"
                  disabled
                ></el-checkbox>
              </template>
            </el-table-column>
            <el-table-column label="非扫码报工" align="center" width="100">
              <template slot-scope="scope">
                <el-checkbox
                  v-model="scope.row.workReportNon"
                  disabled
                ></el-checkbox>
              </template>
            </el-table-column>

            <el-table-column label="标准工时/S" align="center">
              <template slot-scope="scope">
                <el-form-item
                  :prop="'tableData.' + scope.$index + '.manHourNum'"
                  :rules="tableRules.manHourNum"
                >
                  <el-input
                    style="margin-top: 16px"
                    v-model.number="scope.row.manHourNum"
                    @change="inputChange()"
                  ></el-input>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column label="标准产能PCS/H" align="center">
              <template slot-scope="scope">
                <el-form-item
                  :prop="'tableData.' + scope.$index + '.capacityNum'"
                  :rules="tableRules.capacityNum"
                >
                  <el-input
                    style="margin-top: 16px"
                    v-model.number="scope.row.capacityNum"
                    @change="inputChange()"
                  ></el-input>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column label="工序变更说明" align="center">
              <template slot-scope="scope">
                <p>
                  {{
                    scope.row.changeInfo == '2'
                      ? '新增'
                      : scope.row.changeInfo == '3'
                      ? '删除'
                      : '无'
                  }}
                </p>
              </template>
            </el-table-column>
          </el-table>
        </el-form>
      </div>
    </div>
    <div class="footer_div">
      <el-row class="btn_row">
        <el-button type="primary" @click="submitForm()">提交</el-button>
        <el-button
          type="primary"
          @click="examine(2)"
          :disabled="choiceForm.status != 1"
        >
          送审
        </el-button>
        <el-button
          type="primary"
          @click="examine(3)"
          :disabled="choiceForm.status != 2"
          v-permissions="'ManHourExamine'"
        >
          审核
        </el-button>
        <el-button @click="back">
          {{ operation === 'edit' ? '取消' : '返回' }}
        </el-button>
      </el-row>
    </div>
    <el-dialog
      title="提交"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :visible.sync="dialogVisible"
      @close="dialogVisible = false"
      width="30%"
    >
      <el-form label-width="80px">
        <el-form-item label="版本编码">
          <el-select v-model="addVersion" placeholder="请选择版本编码">
            <el-option label="A" value="A"></el-option>
            <el-option label="B" value="B"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onSubmit()">确认</el-button>
          <el-button @click="dialogVisible = false">取消</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<script>
  import {
    getManHourByMaterialCode,
    add,
    audit
  } from '@/api/processRoute/manHour'

  export default {
    data() {
      return {
        checkbox: false,
        operation: '',
        selectlistRow: [],
        editionOptions: [],
        dialogVisible: false,
        bottleneck: '',
        addVersion: '',
        choiceForm: {
          auditTime: '',
          createTime: '',
          createUser: '',
          auditUser: '',
          materialCode: '',
          status: '',
          version: ''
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
        updateData: {}
      }
    },
    mounted() {
      this.init(this.$route.query)
    },
    methods: {
      tableRowClassName({ row, rowIndex }) {
        console.log(row, '111')
        if (row.changeInfo == 3) {
          return 'warning-row'
        } else if (row.changeInfo == 2) {
          return 'success-row'
        }
        return ''
      },

      handleSelectionChange(val) {
        console.log(val)
        this.selectedMaterial = val
      },
      changeVersion() {
        for (let i = 0; i < this.editionOptions.length; i++) {
          if (this.choiceForm.version == this.editionOptions[i].version) {
            this.choiceForm.auditTime = this.editionOptions[i].auditTime
            this.choiceForm.auditUser = this.editionOptions[i].auditUser
            this.choiceForm.createTime = this.editionOptions[i].createTime
            this.choiceForm.createUser = this.editionOptions[i].createUser
            this.choiceForm.materialCode = this.editionOptions[i].materialCode
            this.choiceForm.status = this.editionOptions[i].status
            this.tableForm.tableData = this.editionOptions[i].manHourDetail
          }
        }
        this.inputChange()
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
            if (!res.data[0].version) {
              for (let i = 0; i < res.data[0].manHourDetail.length; i++) {
                res.data[0].manHourDetail[i].manHourNum = ''
                res.data[0].manHourDetail[i].capacityNum = ''
              }
              this.tableForm.tableData = res.data[0].manHourDetail
              this.choiceForm = res.data[0]
            } else {
              this.tableForm.tableData = []
              this.editionOptions = res.data
            }
          }
        })
      },
      inputChange() {
        this.$refs['tableForm'].validate((valid) => {
          if (valid) {
            this.bottleneck = ''
            let result = this.findMinByValue(this.tableForm.tableData)
            result.forEach((item) => {
              this.bottleneck +=
                item.workProcedureCode + '/' + item.workProcedureName + ','
            })
            // this.bottleneck =
            //   result.workProcedureCode + '/' + result.workProcedureName
            console.log(result)
          } else {
            console.log('error submit!!')
            return false
          }
        })
      },
      findMinByValue(arr) {
        if (arr.length == 0) {
          return []
        }
        let data = JSON.parse(JSON.stringify(arr))
        for (let i = 0; i < data.length; i++) {
          if (data[i].changeInfo == 3) {
            data.splice(i, 1)
          }
        }
        let minValue = Math.min(...data.map((item) => item.capacityNum))
        // 过滤出所有具有最小值的对象
        return data.filter((item) => item.capacityNum == minValue)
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
      onSubmit() {
        if (!this.addVersion) {
          return this.$message.error('请选择版本编码！')
        }
        let data = {
          materialCode: this.choiceForm.materialCode,
          version: this.addVersion,
          manHourDetail: this.tableForm.tableData,
          bottleneckProcess: this.bottleneck
        }
        add(data).then((res) => {
          if (res.success) {
            this.$message.success('提交成功！')
            this.back()
          }
        })
      },

      examine(i) {
        let data = {
          materialCode: this.choiceForm.materialCode,
          version: this.choiceForm.version,
          status: i
        }
        audit(data).then((res) => {
          this.$message.success('操作成功！')
          this.back()
        })
      },
      // 获取表格选中时的数据
      selectRow(val) {
        this.selectlistRow = val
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
  .el-table .warning-row {
    background: #f56c6d;
  }

  .el-table .success-row {
    background: #67c239;
  }
</style>
