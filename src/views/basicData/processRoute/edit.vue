<!--工艺路线编辑详情页-->
<template>
  <div>
    <div>
      <h2>{{ operation === 'edit' ? editTitle : detailsTitle }}</h2>
    </div>
    <div>
      <h3>基本信息</h3>
      <el-form
        :model="ruleForm"
        :rules="formRules"
        ref="ruleForm"
        label-width="100px"
      >
        <el-row>
          <el-col :span="8">
            <el-form-item label="单据编号">
              <el-input v-model="ruleForm.code" :disabled="true"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="工艺名称" prop="name">
              <el-input
                v-model="ruleForm.name"
                :disabled="isDetails"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="工序数">
              <el-input v-model="ruleForm.stepNum" :disabled="true"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="物料编号">
              <el-input
                v-model="ruleForm.materialCode"
                :disabled="true"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="物料名称">
              <el-input
                v-model="ruleForm.materialName"
                :disabled="true"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="单据状态">
              <el-select
                v-model="ruleForm.status"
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
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="创建人">
              <el-input
                v-model="ruleForm.createUser"
                :disabled="true"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="创建时间">
              <el-input
                v-model="ruleForm.createTime"
                :disabled="true"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="审核人">
              <el-input
                v-model="ruleForm.checkUser"
                :disabled="true"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="审核时间">
              <el-input
                v-model="ruleForm.checkTime"
                :disabled="true"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="修改人">
              <el-input
                v-model="ruleForm.updateUser"
                :disabled="true"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="修改时间">
              <el-input
                v-model="ruleForm.updateTime"
                :disabled="true"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <div>
      <h3>工序明细</h3>
    </div>
    <div class="div-curd-table-class">
      <div class="btn_div" v-if="!isDetails">
        <el-button class="el-icon-plus" @click.prevent="addRow()"></el-button>
        <el-button class="el-icon-minus" @click.prevent="delData()"></el-button>
      </div>
      <div class="div-table">
        <el-form
          :model="tableForm"
          :rules="tableRules"
          ref="tableForm"
          label-width="100px"
          class="demo-ruleForm"
        >
          <el-table
            :data="tableForm.tableData"
            ref="table"
            tooltip-effect="dark"
            stripe
            style="width: 100%"
            @selection-change="selectRow"
          >
            <el-table-column
              type="selection"
              width="45"
              align="center"
              fixed="left"
              :selectable="canSelect"
            ></el-table-column>
            <el-table-column label="序号" align="center" width="50">
              <template slot-scope="scope">
                <p>{{ (scope.$index + 1) * 10 }}</p>
              </template>
            </el-table-column>
            <el-table-column label="工序名称" align="center">
              <template slot-scope="scope">
                <el-form-item
                  :prop="'tableData.' + scope.$index + '.workProcedureCode'"
                  :rules="tableRules.workProcedureCode"
                >
                  <el-input
                    :disabled="isDetails"
                    v-model="
                      scope.row.workProcedureCode +
                      '/' +
                      scope.row.workProcedureName
                    "
                    style="width: calc(100% - 20px); margin-top: 16px"
                    @click.native="query(scope.row, '1')"
                  >
                    <i
                      slot="suffix"
                      class="el-input__icon el-icon-search"
                      @click="query"
                    ></i>
                  </el-input>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column label="扫码报工" align="center" width="100">
              <template slot-scope="scope">
                <el-checkbox
                  v-model="scope.row.workReport"
                  :disabled="
                    isDetails ||
                    (scope.row.equipmentList.length === 0 &&
                      !scope.row.workReport)
                  "
                ></el-checkbox>
              </template>
            </el-table-column>
            <el-table-column label="非扫码报工" align="center" width="100">
              <template slot-scope="scope">
                <el-checkbox
                  v-model="scope.row.workReportNon"
                  :disabled="isDetails"
                ></el-checkbox>
              </template>
            </el-table-column>
            <el-table-column label="设备" align="center">
              <template slot-scope="scope">
                <el-select
                  v-model="scope.row.equipmentList"
                  multiple
                  placeholder="请选择设备"
                  :disabled="isDetails"
                  filterable
                >
                  <el-option
                    v-for="item in equipmentOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="操作" align="center" v-if="!isDetails">
              <template slot-scope="scope">
                <el-button
                  class="el-icon-top"
                  @click.prevent="moveUp(scope.row, scope.$index)"
                ></el-button>
                <el-button
                  class="el-icon-bottom"
                  @click.prevent="moveDown(scope.row, scope.$index)"
                ></el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-form>
      </div>
    </div>
    <div class="footer_div">
      <el-row class="btn_row">
        <el-button type="primary" v-if="!isDetails" @click="submitForm()">
          提交
        </el-button>
        <el-button v-if="!isDetails" @click="reset">重置</el-button>
        <el-button @click="back">
          {{ operation === 'edit' ? '取消' : '返回' }}
        </el-button>
      </el-row>
    </div>
    <el-dialog
      :title="this.selectType == 1 ? '选择工序' : '选择设备'"
      :visible="isShowPickFixedPoint"
      width="90%"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :show-close="true"
      :before-close="handleClose"
    >
      <curd-page
        :query-form-config="queryFormConfig"
        :query-form-data="queryFormData"
        :query-function="pageQueryFunction"
        :table-columns="tableColumns"
        :headerAction="false"
        :checkbox="checkbox"
        ref="curdPage"
        dialog-width="100%"
      >
        <template #more-operations="scope">
          <el-row>
            <el-button @click="selectData(scope.row)">选择</el-button>
          </el-row>
        </template>
      </curd-page>
    </el-dialog>
  </div>
</template>

<script>
  import { workProcedureQueryAll } from '@/api/processRoute/processRouteProcedure'
  import { pageQuery, queryAll } from '@/api/workProcedure/workProcedure'
  import { queryAllEqu } from '@/api/equipment'
  import { edit } from '@/api/processRoute/processRoute'

  export default {
    data() {
      return {
        checkbox: false,
        pageQueryFunction: pageQuery,
        selectType: 1,
        isShowPickFixedPoint: false,
        editTitle: '工艺路线编辑',
        detailsTitle: '工艺路线详情',
        operation: '',
        selectlistRow: [],
        workProcedureOptions: [],
        equipmentOptions: [],
        isDetails: false,
        ruleForm: {
          code: '',
          name: '',
          stepNum: '',
          materialCode: '',
          materialName: '',
          status: '',
          createUser: '',
          createTime: '',
          checkUser: '',
          checkTime: '',
          updateUser: '',
          updateTime: ''
        },
        formRules: {
          name: [
            { required: true, message: '工艺名称不能为空', trigger: 'blur' },
            { max: 20, message: '工艺名称不能超过20位', trigger: 'blur' }
          ]
        },
        statusOptions: [
          { label: '已审核', value: 1 },
          { label: '未审核', value: 2 }
        ],
        tableForm: {
          tableData: []
        },
        tableRules: {
          workProcedureCode: [
            { required: true, message: '工序名称不能为空', trigger: 'blur' }
          ]
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'code', placeholder: '单据编号' },
          { itemType: 'input', prop: 'name', placeholder: '工序名称' },
          {
            itemType: 'select',
            prop: 'status',
            placeholder: '单据状态',
            enum: 'DOCUMENT_STATUS'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            span: 2
          }
        ],
        queryFormData: {
          code: '',
          name: '',
          status: 1,
          createTimeInterval: [],
          createUser: ''
        },
        tableColumns: [
          { label: '单据编号', prop: 'code' },
          { label: '单据状态', prop: 'status', enumType: 'DOCUMENT_STATUS' },
          { label: '工序名称', prop: 'name' },
          { label: '创建时间', prop: 'createTime' },
          { label: '创建人', prop: 'createUser' }
        ],
        updateData: {}
      }
    },
    mounted() {
      this.init(this.$route.query)
    },
    methods: {
      //选择工序/设备
      selectData(data) {
        //选择工序
        if (this.selectType == 1) {
          this.tableForm.tableData.forEach((v, i) => {
            if (this.updateData.serialNum === v.serialNum) {
              // 替换工序
              v.workProcedureCode = data.code
              v.workProcedureName = data.name
            }
          })
        }
        //选择设备
        // if (this.selectType == 2) {
        // }

        this.isShowPickFixedPoint = false
      },
      handleSelectionChange(val) {
        console.log(val)
        this.selectedMaterial = val
      },
      query(data, type) {
        this.selectType = type
        this.isShowPickFixedPoint = true
        this.updateData = data
      },
      handleClose() {
        this.$confirm('确认关闭？')
          .then((_) => {
            this.isShowPickFixedPoint = false
          })
          .catch(() => {})
      },
      //初始化
      init(data) {
        this.operation = data.type
        this.ruleForm = { ...JSON.parse(data.data) }

        if (this.operation == 'edit') {
          this.isDetails = false
        } else if (this.operation == 'details') {
          this.isDetails = true
        }
        //工艺路线工序
        let params = {
          processCode: this.ruleForm.code
        }
        workProcedureQueryAll(params).then((res) => {
          if (res.success) {
            res.data.forEach((item) => {
              item.workReportNon = false
              if (item.workReportNonScan == 1) {
                item.workReportNon = true
              }
            })
            this.tableForm.tableData = res.data
          }
        })

        //工序列表
        // queryAll().then(res => {
        //   if (res.success) {
        //     let list = res.data;
        //     list.forEach(item => {
        //       this.workProcedureOptions.push(
        //         {
        //           value: item.code,
        //           label: item.code + "/" + item.name
        //         }
        //       )
        //     })
        //   }
        // })

        //设备列表
        queryAllEqu().then((res) => {
          if (res.success) {
            let list = res.data
            list.forEach((item) => {
              this.equipmentOptions.push({
                value: item.equipmentId,
                label: item.equipmentId + '/' + item.name
              })
            })
          }
        })
      },
      //提交
      submitForm() {
        this.$refs['ruleForm'].validate((valid) => {
          if (valid) {
            this.$refs['tableForm'].validate((valid) => {
              if (valid) {
                //检测
                var list = this.tableForm.tableData
                for (var i = 0; i < list.length; i++) {
                  //检测重复工序
                  for (var j = i + 1; j < list.length; j++) {
                    if (
                      list[i].workProcedureCode == list[j].workProcedureCode
                    ) {
                      this.$message.error(
                        '工序' + list[i].workProcedureCode + '重复！'
                      )
                      return false
                    }
                  }

                  //检测报工
                  if (list[i].workReport) {
                    if (list[i].equipmentList.length <= 0) {
                      this.$message.error(
                        '工序' +
                          list[i].workProcedureCode +
                          '未绑定设备不可报工！'
                      )
                      return false
                    }
                  }
                }

                //检测设备重复
                var equipmentList = []
                for (var i = 0; i < list.length; i++) {
                  equipmentList = equipmentList.concat(list[i].equipmentList)
                }

                for (var i = 0; i < equipmentList.length; i++) {
                  for (var j = i + 1; j < equipmentList.length; j++) {
                    if (equipmentList[i] == equipmentList[j]) {
                      this.$message.error('设备' + equipmentList[i] + '重复！')
                      return false
                    }
                  }
                }
                for (let i = 0; i < list.length; i++) {
                  //检测重复工序
                  if (list[i].workReport && list[i].workReportNon) {
                    this.$message.error('不可同时报工！')
                    return false
                  }
                }

                for (let i = 0; i < list.length; i++) {
                  if (list[i].workReportNon) {
                    list[i].workReportNonScan = '1'
                  } else {
                    list[i].workReportNonScan = '0'
                  }
                }
                var data = {
                  code: this.ruleForm.code,
                  materialCode: this.ruleForm.materialCode,
                  name: this.ruleForm.name,
                  stepNum: this.ruleForm.stepNum,
                  workProcedures: list
                }

                edit(data).then((res) => {
                  if (res.success) {
                    this.$message.success('修改成功！')
                    this.back()
                  }
                })
              } else {
                console.log('error submit!!')
                return false
              }
            })
          } else {
            console.log('error submit!!')
            return false
          }
        })
      },
      // 获取表格选中时的数据
      selectRow(val) {
        this.selectlistRow = val
      },
      // 增加行
      addRow() {
        let serialNum = 0
        if (this.tableForm.tableData.length >= 1) {
          serialNum =
            this.tableForm.tableData[this.tableForm.tableData.length - 1]
              .serialNum + 1
        }

        let list = {
          serialNum: serialNum,
          workProcedureCode: '',
          workProcedureName: '',
          workReport: false,
          workReportNon: false,
          equipmentList: []
        }
        this.tableForm.tableData.push(list)
        this.ruleForm.stepNum += 1
      },
      // 删除选中行
      delData() {
        let selectNum = this.selectlistRow.length
        if (selectNum <= 0) {
          this.$message.warning('未选中数据！')
          return
        }
        for (let i = 0; i < selectNum; i++) {
          let val = this.selectlistRow
          // 获取选中行的索引的方法S
          val.forEach((val) => {
            this.tableForm.tableData.forEach((v, i) => {
              if (val.serialNum === v.serialNum) {
                // i 为选中的索引
                this.tableForm.tableData.splice(i, 1)
              }
            })
          })
          this.ruleForm.stepNum -= 1
        }
        // 删除完数据之后清除勾选框
        this.$refs.table.clearSelection()
      },
      //上移
      moveUp(item, index) {
        if (index == 0) {
          return
        }
        this.tableForm.tableData.splice(index - 1, 0, item) // 定位到点击位置的上一行，0即不删除如何元素，在此位置插入item
        this.tableForm.tableData.splice(index + 1, 1) // 此时数组中有重复元素，把原来被挤下去的元素删除
      },
      //下移
      moveDown(item, index) {
        this.tableForm.tableData.splice(index + 2, 0, item)
        this.tableForm.tableData.splice(index, 1)
      },
      //重置
      reset() {
        this.ruleForm = { ...JSON.parse(this.$route.query.data) }

        //工艺路线工序
        let params = {
          processCode: this.ruleForm.code
        }
        workProcedureQueryAll(params).then((res) => {
          if (res.success) {
            res.data.forEach((item) => {
              item.workReportNon = false
              if (item.workReportNonScan == 1) {
                item.workReportNon = true
              }
            })
            this.tableForm.tableData = res.data
          }
        })
      },
      back() {
        // this.$router.go(-1); //返回上一层
        this.$router.push('processRoute')
      },
      //多选框状态
      canSelect() {
        return !this.isDetails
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
