<template>
  <div class="rejection">
    <div class="title">
      <span>
        <img src="@/assets/kbss/titleImg.png" alt="" />
        <span>不良统计</span>
      </span>
      <span></span>
    </div>
    <div class="select">
      <span>机种名称</span>
      <el-select
        v-model="machineTypeId"
        placeholder="请选择"
        style="width: 155px"
        @change="drawLineChart()"
      >
        <el-option
          v-for="item in options"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        ></el-option>
      </el-select>
    </div>
    <div style="padding: 10px 0">
      <el-radio-group v-model="radio" @change="radioChange()">
        <el-radio-button label="yesterday">昨日</el-radio-button>
        <el-radio-button label="week">本周</el-radio-button>
        <el-radio-button label="month">本月</el-radio-button>
        <el-radio-button label="year">本年</el-radio-button>
      </el-radio-group>
    </div>
    <el-date-picker
      v-model="calendar"
      type="daterange"
      range-separator="至"
      start-placeholder="开始日期"
      end-placeholder="结束日期"
      style="width: 220px"
      @change="calendarChange()"
      value-format="yyyy-MM-dd HH:mm:ss"
    ></el-date-picker>

    <div class="line-wrap" ref="charts"></div>
  </div>
</template>
<script>
  import { badStatistics } from '@/api/andon/kbss'
  import { allMachineType } from '@/api/machineType'
  import * as echarts from 'echarts'
  export default {
    data() {
      return {
        radio: 'yesterday',
        machineTypeId: '',
        calendar: [],
        options: []
      }
    },
    mounted() {
      this.getMachine()
    },
    methods: {
      getMachine() {
        allMachineType().then((res) => {
          this.options = res.data.map((item) => {
            return {
              label: item.name,
              value: item.machineTypeId
            }
          })
          if (this.options.length > 0) {
            this.machineTypeId = this.options[0].value
            this.drawLineChart()
          }
        })
      },
      drawLineChart() {
        this.chartLine = echarts.init(this.$refs.charts) // 基于准备好的dom，初始化echarts实例
        let option = {
          tooltip: {
            trigger: 'item'
          },
          legend: {
            bottom: 10
          },
          grid: {
            left: '1%',
            right: '1%',
            bottom: '10%',
            containLabel: true
          },
          series: {
            name: '暂无数据',
            type: 'pie',
            center: ['50%', '40%'],
            radius: ['30%', '50%'],
            data: [],
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            }
          }
        }
        let data = {
          machineTypeId: this.machineTypeId,
          // machineTypeId: 'JZ1001',
          timeQueryType: this.radio
        }
        if (this.calendar && this.calendar.length > 0) {
          data.startTime = this.calendar[0]
          data.endTime = this.calendar[1]
        }
        badStatistics(data).then((res) => {
          let chartData = res.data
          console.log(option)
          chartData.forEach((i) => {
            option.series.data.push({ name: i.name, value: i.value })
          })
          this.chartLine.setOption(option)
        })
        // 使用刚指定的配置项和数据显示图表
      },
      radioChange() {
        this.calendar = []
        this.drawLineChart()
      },
      calendarChange() {
        if (this.calendar) {
          this.radio = 'calendar'
        } else {
          this.radio = 'yesterday'
        }
        this.drawLineChart()
      }
    }
  }
</script>
<style lang="scss" scoped>
  .rejection {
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
    span:nth-child(1) {
      display: flex;
      align-items: center;
    }
    img {
      width: 30px;
      height: 30px;
      margin-right: 10px;
    }
  }
  .select {
    display: flex;
    align-items: center;
    span {
      font-size: 14px;
      font-weight: 400;
      color: #2a2a2a;
      line-height: 20px;
      margin-right: 10px;
    }
  }
  .line-wrap {
    flex: 1;
  }
</style>
