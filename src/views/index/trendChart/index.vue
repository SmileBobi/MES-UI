<template>
  <div>
    <div style="width: 100%" v-for="(item, index) in chartData" :key="index">
      <h2>{{ item.name }}</h2>
      <div class="mainTest" style="width: 100%; height: 400px" />
    </div>

    <!-- <div id="main" style="width: 100%; height: 400px"></div> -->
  </div>
</template>

<script>
  import * as echarts from 'echarts'
  export default {
    props: {
      chartData: { type: Array, required: true }
    },
    data() {
      return {
        timer: undefined,
        laserYieldWarningNum: 0,
        getStatisticsTime: ''
      }
    },
    watch: {
      chartData() {
        console.log(this.chartData, '111111111111111')
        // this.getChart(this.chartData)
        this.$nextTick(() => {
          this.initChart()
        })
      }
    },
    methods: {
      initChart() {
        // 通过getElementsByClassName获取class叫mainTest的div盒子节点
        let chartDom = document.getElementsByClassName('mainTest')
        console.log(chartDom)
        // 循环所有echarts节点
        for (let i = 0; i < chartDom.length; i++) {
          // 初始化每个图表
          let myChart = echarts.init(chartDom[i])

          let option = {
            grid: {
              // 设置图例距离容器左侧的距离，支持像素值和百分比
              left: '5%', // 或者 left: '100px'
              // 设置图例距离容器右侧的距离，支持像素值和百分比
              right: '5%' // 或者 right: '100px'
            },
            title: {
              text: ''
            },
            tooltip: {
              trigger: 'axis'
            },
            xAxis: {
              type: 'category',
              boundaryGap: false,
              data: this.chartData[i].valueTime
            },
            yAxis: {
              type: 'value',
              boundaryGap: [0, '20%']
            },
            dataZoom: [
              {
                type: 'inside',
                start: 0,
                end: 10000
              }
            ],
            series: [
              {
                data: this.chartData[i].warningCountList,
                type: 'bar',
                itemStyle: {
                  borderRadius: [50, 50, 0, 0] // 这里设置圆角的大小
                },
                barWidth: '20%' // 设置柱子宽度为类目宽度的50%
              }
            ]
          }

          option && myChart.setOption(option, true)

          window.addEventListener('resize', function () {
            // 监听窗口变动实时渲染
            myChart.resize()
          })
        }
      }
    },
    mounted() {
      // this.getChart()
    }
  }
</script>

<style scoped></style>
