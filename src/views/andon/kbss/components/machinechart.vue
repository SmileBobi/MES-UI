<template>
  <div class="machinechart">
    <div class="title">
      <span>
        <img src="@/assets/kbss/titleImg.png" alt="" />
        <span>机种产量趋势</span>
      </span>
      <span>
        <el-button
          type="text"
          icon="el-icon-s-tools"
          @click="onEdit()"
        ></el-button>
      </span>
    </div>
    <div class="search">
      <el-radio-group v-model="radio" @change="radioChange()">
        <el-radio-button label="week">本周</el-radio-button>
        <el-radio-button label="month">本月</el-radio-button>
        <el-radio-button label="year">本年</el-radio-button>
      </el-radio-group>
      <el-date-picker
        v-model="calendar"
        type="daterange"
        range-separator="至"
        start-placeholder="开始日期"
        end-placeholder="结束日期"
        style="width: 200px"
        @change="calendarChange()"
        value-format="yyyy-MM-dd HH:mm:ss"
      ></el-date-picker>
    </div>
    <div class="line-wrap" ref="charts"></div>
    <el-dialog
      :visible.sync="visible"
      title="选择机种"
      :before-close="handleClose"
      width="500px"
      append-to-body
    >
      <Edit @close="handleClose" ref="editsVue" />
    </el-dialog>
  </div>
</template>
<script>
  import * as echarts from 'echarts'
  import Edit from './edit.vue'
  import { manageKanbanQuery } from '@/api/andon/kbss'
  export default {
    components: {
      Edit
    },
    data() {
      return {
        radio: 'week',
        calendar: '',
        chartLine: null,
        data: [],
        visible: false,
        chartData: []
      }
    },
    mounted() {
      this.drawLineChart()
    },
    methods: {
      drawLineChart() {
        this.chartLine = echarts.init(this.$refs.charts) // 基于准备好的dom，初始化echarts实例
        let data = {
          manageKanbanQueryType: 'modelOutputTrendHandle',
          timeQueryType: this.radio,
          timeInterval: this.calendar
        }
        manageKanbanQuery(data).then((res) => {
          this.chartData = res.data
          let chartData = res.data
          let option = {
            tooltip: {
              trigger: 'axis',
              axisPointer: {
                type: 'cross'
              }
            },
            legend: {
              data: []
            },
            grid: {
              left: '1%',
              right: '4%',
              bottom: '5%',
              containLabel: true
            },
            xAxis: {
              type: 'category',
              boundaryGap: false,
              data: [],
              splitLine: {
                lineStyle: {
                  type: 'dashed'
                }
              }
            },
            yAxis: {
              type: 'value',
              splitLine: {
                lineStyle: {
                  type: 'dashed'
                }
              }
            },
            series: []
          }

          chartData.forEach((item, index) => {
            option.legend.data.push(item[0].name)
            // option.series[index].name = item[0].name
            option.series.push({
              name: item[0].name,
              type: 'line',
              emphasis: {
                focus: 'series'
              },
              smooth: true,
              data: []
            })
            item.forEach((child) => {
              option.series[index].data.push(child.yield)
            })
          })
          chartData[0].forEach((child) => {
            if (
              this.radio == 'month' ||
              this.radio == 'week' ||
              this.radio == 'calendar'
            ) {
              option.xAxis.data.push(child.startTime.slice(5, 10))
            }
            if (this.radio == 'year') {
              option.xAxis.data.push(child.startTime.slice(0, 7))
            }
          })
          this.chartLine.setOption(option)
        })

        // 使用刚指定的配置项和数据显示图表
      },
      radioChange() {
        this.calendar = ''
        this.drawLineChart()
      },
      calendarChange() {
        if (this.calendar) {
          this.radio = 'calendar'
        } else {
          this.radio = 'week'
        }

        this.drawLineChart()
      },
      onEdit() {
        this.visible = true
        setTimeout(() => {
          this.$refs.editsVue.getMachuineData(this.chartData)
        })
      },
      handleClose() {
        this.drawLineChart()
        this.visible = false
      }
    }
  }
</script>
<style lang="scss" scoped>
  .machinechart {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
  }
  .title {
    align-items: center;
    color: #4f4f4f;
    font-size: 16px;
    padding: 17px 0;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    span:nth-child(1) {
      display: flex;
      align-items: center;
    }
    img {
      width: 30px;
      height: 30px;
      margin-right: 10px;
    }
    button {
      font-size: 20px;
      color: #000000;
    }
  }
  .search {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    .el-input__icon {
      display: none !important;
    }
  }
  .line-wrap {
    flex: 1;
  }
</style>
<style>
  .search .el-icon-date {
    display: none !important;
  }
</style>
