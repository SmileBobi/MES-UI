<template>
  <div>
    <div style="display: flex">
      <el-button style="height: 40px" @click="back">退出预览</el-button>
      <div style="flex: 1; text-align: center">
        <h1>苏州盈科电子有限公司</h1>
        <h2>X-R管制图</h2>
      </div>
    </div>
    <div id="xpreview" style="width: 100%; height: 300px"></div>
    <div id="rpreview" style="width: 100%; height: 300px"></div>
  </div>
</template>
<script>
  import * as echarts from 'echarts'
  export default {
    data() {
      return {
        xData: {},
        rData: {},
        queryData: {}
      }
    },
    mounted() {
      this.queryData = JSON.parse(this.$route.query.data)
      console.log(JSON.parse(this.$route.query.data))
      this.xData = JSON.parse(this.$route.query.data).xpreview
      this.rData = JSON.parse(this.$route.query.data).rpreview
      this.initChart()
    },
    methods: {
      initChart() {
        let myChartX = echarts.init(document.getElementById('xpreview'))
        let myChartR = echarts.init(document.getElementById('rpreview'))
        let optionX = {
          title: {
            text: 'X管制图'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['数据', '上限', '下限', '平均线']
          },
          xAxis: {
            type: 'category',
            data: this.xData.xaxisData
          },
          yAxis: {
            type: 'value',
            min: this.xData.yaxisMin,
            max: this.xData.yaxisMax
          },
          series: [
            {
              name: '数据',
              type: 'line',
              data: this.xData.seriesData,
              label: {
                show: true,
                position: 'top'
              }
            },
            {
              name: '上限',
              type: 'line',
              data: this.xData.seriesUpperLimitData,
              markLine: {
                symbol: 'none',
                data: [{ type: 'max', name: '上限' }]
              }
            },
            {
              name: '下限',
              type: 'line',
              data: this.xData.seriesLowerLimitData,
              markLine: {
                symbol: 'none',
                data: [{ type: 'min', name: '下限' }]
              }
            },
            {
              name: '平均线',
              type: 'line',
              data: this.xData.seriesAverageData,
              markLine: {
                symbol: 'none',
                data: [{ yAxis: this.xData.seriesAverageData, name: '平均线' }]
              }
            }
          ],
          markPoint: {
            symbol: 'circle',
            symbolSize: 10,
            data: [
              { type: 'max', name: '最大值' },
              { type: 'min', name: '最小值' }
            ]
          }
        }
        let optionR = {
          title: {
            text: 'R管制图'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['数据', '上限', '下限', '平均线']
          },
          xAxis: {
            type: 'category',
            data: this.rData.xaxisData
          },
          yAxis: {
            type: 'value',
            min: this.rData.yaxisMin,
            max: this.rData.yaxisMax
          },
          series: [
            {
              name: '数据',
              type: 'line',
              data: this.rData.seriesData,
              label: {
                show: true,
                position: 'top'
              }
            },
            {
              name: '上限',
              type: 'line',
              data: this.rData.seriesUpperLimitData,
              markLine: {
                symbol: 'none',
                data: [{ type: 'max', name: '上限' }]
              }
            },
            {
              name: '下限',
              type: 'line',
              data: this.rData.seriesLowerLimitData,
              markLine: {
                symbol: 'none',
                data: [{ type: 'min', name: '下限' }]
              }
            },
            {
              name: '平均线',
              type: 'line',
              data: this.rData.seriesAverageData,
              markLine: {
                symbol: 'none',
                data: [{ yAxis: this.rData.seriesAverageData, name: '平均线' }]
              }
            }
          ],
          markPoint: {
            symbol: 'circle',
            symbolSize: 10,
            data: [
              { type: 'max', name: '最大值' },
              { type: 'min', name: '最小值' }
            ]
          }
        }
        // 使用刚指定的配置项和数据显示图表
        myChartX.setOption(optionX)
        myChartR.setOption(optionR)
      },
      back() {
        // this.$router.back()
        this.$router.go(-1) //返回上一层
      }
    }
  }
</script>
