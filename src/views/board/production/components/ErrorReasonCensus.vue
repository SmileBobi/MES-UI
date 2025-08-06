'
<template>
  <div class="ratioContent">
    <div class="ratioContent_title">{{ title }}</div>
    <div class="pie-wrap" ref='pieCharts'></div>
<!--    <div class="ratioContent_carousel">-->
<!--      <el-carousel indicator-position="none" arrow="never" trigger="click" height="280px">-->
<!--        <el-carousel-item v-for="(item,index) in itemData" :key="index">-->
<!--          <v-chart style="height: 280px;width: 340px" :option="item"/>-->
<!--        </el-carousel-item>-->
<!--      </el-carousel>-->

<!--    </div>-->
  </div>
</template>

<script>
import {mapGetters} from "vuex";
import {productionErrorCensus} from '@/api/kanban'
import * as echarts from "echarts";

export default {
  name: "ErrorReasonCensus",
  props: {
    title: {type: String, default: '异常原因统计'}
  },
  computed: {
    ...mapGetters({
      configData: 'productionKanban/configData',
    }),
  },
  data() {
    return {
      chartPie: null
    }
  },
  methods: {
    // getDefaultOptions() {
    //   return {
    //     title: {
    //       show: false,
    //     },
    //     legend: {
    //       show: false,
    //     },
    //     animationDuration: 100,
    //     tooltip: {
    //       trigger: 'item',
    //       formatter: '{b}: {c}',
    //     },
    //     series: [
    //       {
    //         type: 'pie',
    //         minAngle: 15,//最小角度
    //         startAngle:270, //起始角度
    //         radius: ['50%', '30%'],
    //         center: ['50%', '50%'],
    //         labelLine:{
    //           normal:{
    //             length: 20
    //           }
    //         },
    //         label: {
    //           formatter: '{b}:\n{c}',
    //           textStyle: {
    //             fontSize: 10,
    //             color: "rgba(255,255,255)",
    //             fontWeight: 400
    //           },
    //         },
    //         data: []
    //       }
    //     ]
    //   }
    // },
    init() {
      this.chatData = []
      productionErrorCensus({
        statisticsStartTime: this.configData.statisticsStartTime,
        statisticsEndTime: this.configData.statisticsEndTime,
        machineTypeId: this.configData.machineTypeId,
      }).then(res => {
        // let option = this.getDefaultOptions();
        // res.data.forEach(item => {
        //   option.series.data.push({
        //     value: item.num, name: item.errorCode
        //   })
        //   option.legend.formatter = (name) => {
        //     let tarValue;
        //     for (let i = 0; i < chatData.length; i++) {
        //       if (chatData[i].name === name) {
        //         tarValue = `${name} : ${chatData[i].value}`;
        //       }
        //     }
        //     return tarValue;
        //   }
        //   this.itemData.push(option)
        // })
        this.drawPieChart(res.data);
      })
    },
    drawPieChart(resData){
      this.chartPie = echarts.init(this.$refs.pieCharts);// 基于准备好的dom，初始化echarts实例
      var option = {
        title: {
          show: false,
        },
        tooltip: {
          trigger: 'item',
          formatter: '{b}: {c}',
        },
        legend: {
          show: false,
        },
        series: [
          {
            type: 'pie',
            minAngle: 15,//最小角度
            startAngle:270, //起始角度
            radius: ['50%', '30%'],
            center: ['50%', '50%'],
            labelLine:{
              normal:{
                length: 50
              }
            },
            label: {
              formatter: '{b}:\n{c}',
              textStyle: {
                fontSize: 12,
                color: "rgba(255,255,255)",
                fontWeight: 400
              },
            },
            data: []
          }
        ]
      };
      resData.map(item => {
        //添加图例
        option.series[0].data.push({
            value: item.num, name: item.errorCode
        })
      })
      this.chartPie.setOption(option);
    }
  }

}
</script>

<style scoped>
.ratioContent {
  padding: 15px;
  height: 330px;
}

.ratioContent_title {
  width: 108px;
  height: 18px;
  font-size: 18px;
  font-family: Adobe Heiti Std;
  font-weight: normal;
  color: #FFFEFE;
  line-height: 34px;
}

/*.ratioContent_carousel {*/
/*  !*padding: 15px 0 15px;*!*/
/*  margin-top: 20px;*/
/*  height: 280px;*/
/*  width: 340px;*/
/*  text-align: center;*/
/*}*/

.pie-wrap {
  height: 100%;
  width: 100%;
}
</style>
'
