<template>
  <div class="boxContent">
    <div class="boxContent_header">
      <div class="header_title">{{title}}</div>
    </div>
    <div class="boxContent__body">
      <div class="line-wrap" ref='charts'>
      </div>
    </div>
  </div>
</template>

<script>
  import * as echarts from 'echarts'
  import {mapGetters} from 'vuex'
  import {getEquipmentNgTrend} from "@/api/equipment";

  export default {
    name: "EquipmentNgTrend",
    computed: {
      ...mapGetters({
        configData: 'productionKanban/configData',
      })
    },
    data() {
      return {
        title: '设备不良趋势',
        chartLine: null
      }
    },
    methods: {
      init() {
        let data = {
          equipmentNgTrend: this.configData.equipmentNgTrend,
          machineTypeId: this.configData.machineTypeId,
          statisticsStartTime: this.configData.statisticsStartTime,
        }
        getEquipmentNgTrend(data).then(res => {
          if (res.success) {
            this.drawLineChart(res.data);
          }
        })
      },
      drawLineChart(data) {
        this.chartLine = echarts.init(this.$refs.charts, 'shine');// 基于准备好的dom，初始化echarts实例
        let option = {
          tooltip: {
            trigger: 'axis'
          },
          grid:{
            x:35,
            y:45,
            x2:5,
            y2:20,
            borderWidth:1
          },
          legend: {//图例
            data: []
          },
          calculable: true,
          xAxis: [//x轴
            {
              type: 'category',
              boundaryGap: false,
              axisTick: {
                show: false
              },
              axisLabel: { //x轴的坐标文字
                show: true,
                textStyle: {
                  color: '#fff' //文字的颜色
                },

              },
              data: ['8:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00', '24:00', '2:00', '4:00', '6:00', '8:00']
            }
          ],
          yAxis: [//y轴
            {
              type: 'value',
              axisTick: {
                show: true
              },
              axisLabel: { //Y轴的坐标文字
                show: true,
                textStyle: {
                  color: '#fff' //文字的颜色
                },
              },
              name: '(%)',
              nameTextStyle: {
                padding: [0, 0, 0, -20],
                color: '#fff' //文字的颜色
              }
            }
          ],
          series: []
        };
        data.map(item => {
          //添加图例
          option.legend.data.push({
            name: item.equipmentName,
            textStyle: {
              color: '#fff'
            }
          })
          //添加数据
          option.series.push({
            name: item.equipmentName,
            type: 'line',
            symbol: 'circle', //变为实心圆
            data: item.data
          })
        })
        // 使用刚指定的配置项和数据显示图表
        this.chartLine.setOption(option);
      }
    }
  }
</script>

<style lang="scss">
  .boxContent {
    padding: 15px;
    height: 100%;
  }

  .boxContent_header {
    margin-top: -10px;
    margin-bottom: -10px;
    height: 51px;
    width: 274px;
    text-align: left;
  }

  .header_title {
    font-size: 18px;
    font-weight: normal;
    color: #E1F0FD;
    line-height: 51px;
  }

  .boxContent__body {
    height: calc(100% - 70px);
    width: 100%;
  }

  .line-wrap {
    width: 100%;
    height: 100%;
  }
</style>
