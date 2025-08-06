<template>
  <div class="common-container">
    <div>
      <h2>良率趋势图</h2>
      <div>
        <el-form
          :inline="true"
          :rules="rules"
          :model="formInline"
          class="demo-form-inline"
          ref="form"
        >
          <el-form-item label="料号" prop="materialCode">
            <filter-select
              v-model="formInline.materialCode"
              :options="materialList"
              option-label="code"
              option-value="code"
              @change="getProcedure"
            ></filter-select>
          </el-form-item>
          <el-form-item label="工序名称" prop="procedure">
            <filter-select
              v-model="formInline.procedure"
              :options="procedureList"
              option-label="workProcedureName"
              option-value="workProcedureCode"
            ></filter-select>
          </el-form-item>
          <el-form-item label="开始日期-结束日期" prop="date">
            <el-date-picker
              v-model="formInline.date"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              :picker-options="pickerOptions"
              value-format="yyyy-MM-dd HH:mm:ss"
              @blur="handlePickerBlur"
            ></el-date-picker>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="onSubmit">查询</el-button>
          </el-form-item>
        </el-form>
      </div>
      <div v-show="showChart">
        <div id="main" style="width: 100%; height: 500px"></div>
      </div>
    </div>
    <div><h2>良率详情</h2></div>
    <div>
      <list-page
        ref="listPage"
        :table-columns="tableColumns"
        :show-operation="false"
        export-file-name="良率详情"
        :query-function="queryFunction"
        :query-form-data="formInline"
        :query-form-config="queryFormConfig"
        :queryForm="true"
      ></list-page>
    </div>
  </div>
</template>
<script>
  import { queryAll } from '@/api/material/material'
  import {
    queryAllReportWorkProcedure,
    getYieldTrend
  } from '@/api/warning/charts'
  import FilterSelect from '@/components/FilterSelect'
  import * as echarts from 'echarts'
  let _minDate = 0
  let millisecondOfDay = 1 * 24 * 60 * 60 * 1000
  const dayRange = 20
  export default {
    components: { FilterSelect },
    data() {
      return {
        queryFunction: getYieldTrend,
        materialList: [],
        procedureList: [],
        queryFormConfig: [],
        formInline: {
          date: [],
          materialCode: '',
          procedure: ''
        },
        showChart: false,
        pickerOptions: {
          disabledDate(time) {
            if (_minDate > 0) {
              return (
                time.getTime() >
                  Math.min(Date.now(), _minDate + 14 * millisecondOfDay) ||
                time.getTime() <
                  Math.max(
                    _minDate - 6 * millisecondOfDay,
                    Date.now() - dayRange * millisecondOfDay
                  )
              )
            } else {
              return (
                time.getTime() > Date.now() ||
                time.getTime() < Date.now() - dayRange * millisecondOfDay
              )
            }
          },
          onPick({ maxDate, minDate }) {
            _minDate = minDate && new Date(minDate).getTime()
          }
        },
        rules: {
          materialCode: [
            { required: true, message: '请选择', trigger: 'blur' }
          ],
          procedure: [{ required: true, message: '请选择', trigger: 'blur' }],
          date: [{ required: true, message: '请选择', trigger: 'blur' }]
        },
        tableColumns: [
          { label: '料号', prop: 'materialCode' },
          { label: '工序名称', prop: 'workProcedureName' },
          { label: '良品数', prop: 'okNum' },
          { label: '不良数', prop: 'ngNum' },
          { label: '良率（%）', prop: 'yield' },
          { label: '日期', prop: 'date' }
        ],
        batchData: {
          resultInfo: []
        }
      }
    },
    mounted() {
      this.initMaterialList()
    },

    methods: {
      handlePickerBlur() {
        _minDate = 0
      },
      initMaterialList() {
        queryAll().then((res) => {
          this.materialList = res.data
        })
      },
      getProcedure() {
        this.formInline.procedure = ''
        this.formInline.date = []
        let data = {
          materialCode: this.formInline.materialCode
        }
        queryAllReportWorkProcedure(data).then((res) => {
          console.log(res)
          this.procedureList = res.data
        })
      },
      async onSubmit() {
        await this.$refs['form'].validate((valid) => {
          if (valid) {
            let data = {
              materialCode: this.formInline.materialCode,
              workProcedureCode: this.formInline.procedure,
              createTimeInterval: this.formInline.date
            }
            this.$refs.listPage.query(data)
            getYieldTrend(data).then((res) => {
              this.showChart = true
              this.batchData.resultInfo = res.data
              let date = []
              let val = []
              for (let i = 0; i < res.data.length; i++) {
                date.push(res.data[i].date)
                val.push({
                  date: res.data[i].date,
                  value: res.data[i].yield,
                  ngNum: res.data[i].ngNum,
                  okNum: res.data[i].okNum
                })
              }
              console.log(val)
              this.$nextTick(() => {
                this.initChart(date, val)
              })
            })
          } else {
            return false
          }
        })
      },
      initChart(date, val) {
        // 通过getElementsByClassName获取class叫mainTest的div盒子节点
        let chartDom = document.getElementById('main')
        // 初始化图表
        let myChart = echarts.init(chartDom)

        let option = {
          title: {
            text: '单位：良率（%）'
          },
          tooltip: {
            trigger: 'item', // 触发类型，'item' 表示数据项图形触发，'axis' 表示坐标轴触发
            // 你可以在这里自定义提示框的显示内容
            formatter: function (a) {
              return `日期:${a.data.date}</br>良率: ${a.data.value}% </br>良品数: ${a.data.okNum}</br>不良数: ${a.data.ngNum}`
            }
          },
          xAxis: {
            type: 'category',
            data: date
          },
          yAxis: {
            type: 'value'
          },
          grid: {
            left: '3%', //距离左边的距离
            right: '1%' //距离右边的距离
          },
          series: [
            {
              data: val,
              type: 'line'
            }
          ]
        }

        myChart.setOption(option)
        window.addEventListener('resize', function () {
          // 监听窗口变动实时渲染
          myChart.resize()
        })
      }
    }
  }
</script>
