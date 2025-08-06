'
<template>
  <div class="ratioContent">
    <div class="ratioContent_title">{{ title }}</div>
    <div class="ratioContent_carousel">
      <el-carousel indicator-position="none" arrow="never" trigger="click" height="140px">
        <el-carousel-item v-for="(item,index) in itemData" :key="index">
          <v-chart style="height: 140px;width: 340px" :option="item"/>
        </el-carousel-item>
      </el-carousel>
    </div>
  </div>
</template>

<script>
import {mapGetters} from "vuex";
import {produceNgYieldQuery} from '@/api/kanban'

export default {
  name: "PoorProcessRatio",
  props: {
    title: {type: String, default: '工序不良比例'}
  },
  computed: {
    ...mapGetters({
      configData: 'productionKanban/configData',
    }),
  },
  data() {
    return {
      data: [],
      chatData: [],
      itemData: [],
      testOptions: {}
    }
  },
  // watch: {
  //   configData() {
  //     this.init();
  //   }
  // },
  methods: {
    getDefaultOptions() {
      return {
        title: {
          left: 'center',
          top: 'center',
          textStyle: {
            color: '#AAD3F6',
            fontSize: '10px',
            fontFamily: 'Adobe Heiti Std',
            fontWeight: 'normal'
          }
        },
        legend: {
          bottom: 0,
          left: 'center',
          textStyle: {
            color: '#9BB9E9'
          }
        },
        series: [
          {
            type: 'pie',
            radius: ['40%', '70%'],
            label: {
              show: false,
            },
            labelLine: {
              show: false
            },
            emphasis: {
              label: {
                show: false,
                fontSize: '16',
                fontWeight: 'bold'
              }
            },
            data: []
          }
        ]
      }
    },
    init() {
      console.log("equipmentNgTrend:", this.configData.produceNgYield)
      this.chatData = []
      produceNgYieldQuery({
        produceNgYield: this.configData.produceNgYield,
        statisticsStartTime: this.configData.statisticsStartTime,
        statisticsEndTime: this.configData.statisticsEndTime,
        machineTypeId: this.configData.machineTypeId,
      }).then(res => {
        res.data.forEach(item => {
          let option = this.getDefaultOptions();
          option.title.text = item.produceName
          let chatData = [{value: item.okTotal, name: 'OK', itemStyle: {color: '#0b62ec',}}, {
            value: item.ngTotal,
            name: 'NG',
            itemStyle: {color: '#FF4B27'}
          },]
          option.series[0].data = chatData
          option.legend.formatter = (name) => {
            let tarValue;
            for (let i = 0; i < chatData.length; i++) {
              if (chatData[i].name === name) {
                tarValue = `${name} : ${chatData[i].value}`;
              }
            }
            return tarValue;
          }
          this.itemData.push(option)
        })
        console.log(this.itemData)
      })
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

.ratioContent_carousel {
  /*padding: 15px 0 15px;*/
  margin-top: 20px;
  height: 280px;
  width: 340px;
  text-align: center;
}
</style>
'
