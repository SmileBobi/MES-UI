<template>
  <div class="boxContent">
    <div class="boxContent__header">
      <div class="header_title">{{ title }}</div>
    </div>
    <div class="boxContent__body">
      <div style="width: 930px;height:200px" v-for="(value, key) in tableHeads" :key="key">
        <div class="table_header">
          <div class="table_header_content" style="width: 390px">
            <div class="table_header_item" :style="{ width: item.width + 'px'}" :key="index"
                 v-for="(item,index) in tableStartHeader">
              {{ item.title }}
            </div>
          </div>
          <div class="table_header_content" style="width: 350px">
            <div class="table_header_item" :key="index" v-for="(item,index) in value.head ">
              {{ item }}
            </div>
          </div>
          <div class="table_header_content" style="width: 190px">
            <div class="table_header_item" :style="{ width: item.width + 'px'}" :key="index"
                 v-for="(item,index) in tableEndHeader ">
              {{ item.title }}
            </div>
          </div>
        </div>
        <div class="table_end">
          <dv-scroll-board :config="value.configData" style="width: 930px;height: 170px"/>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {mapGetters} from "vuex";
import {productOutDetail} from '@/api/kanban'
import dayjs from 'dayjs'
import {calcPercentage} from '@/utils'

const defaultTableConfig = {
  waitTime: 1000,
  rowNum: 4,
  headerBGC: '#081E50',
  oddRowBGC: 'transparent',
  evenRowBGC: 'transparent',
}
export default {
  name: "ProductOutDetail",
  props: {
    header: {type: Boolean, default: true},
    icon: String,
    title: {type: String, default: "产线产品明细"},
  },
  computed: {
    ...mapGetters({
      configData: 'productionKanban/configData',
    }),
  },
  data() {
    return {
      tableStartHeader: [
        {title: '班次', width: 40},
        {title: '产线', width: 160},
        {title: '人时效率', width: 50},
        {title: '排线人力', width: 50},
        {title: '负责人', width: 90}
      ],
      tableEndHeader: [{title: '合计', width: 80}, {title: '达成率', width: 110}],
      tableHeads: [],
    }
  },
  // watch: {
  //   configData() {
  //     this.init()
  //   }
  // },
  methods: {
    groupBy(list, fn) {
      const groups = {};
      list.forEach(function (o) {
        const group = (fn(o));
        groups[group] = groups[group] || [];
        groups[group].push(o);
      });
      return groups;
    },
    init: function () {
      console.log("config:", this.configData)
      if (this.configData === null || this.configData.productionLineSchedule.length < 1 || this.configData.productionLineStatisticsTime.length < 1) {
        this.$message.error("未配置产品产线信息！")
        return
      }
      let params = {
        productionLineSchedule: this.configData.productionLineSchedule,
        productionLineStatisticsTime: this.configData.productionLineStatisticsTime,
        machineTypeId: this.configData.machineTypeId
      }
      productOutDetail(params).then(res => {
        this.initTableData(res.data);
      })
    }
    ,
    initTableData: function (outDetail) {
      this.tableHeads = []
      let productionLineSchedule = this.configData.productionLineSchedule
      let productionLineStatisticsTime = this.configData.productionLineStatisticsTime
      let groupBySchedule = this.groupBy(productionLineSchedule, (schedule) => {
        return schedule.shift
      });
      for (let schedule in groupBySchedule) {
        let customHeadContent = []
        let scheduleEl = groupBySchedule[schedule]
        console.log('test', scheduleEl)
        productionLineStatisticsTime.filter(time => {
          if (schedule === time.shift) {
            customHeadContent.push(dayjs(time.startTime).format('HH:mm') + '-' + dayjs(time.endTime).format('HH:mm'))
          }
          return schedule === time.shift
        });
        if (customHeadContent === undefined || customHeadContent.length < 1) {
          return
        }
        let obj = {}
        Object.assign(obj, defaultTableConfig)
        obj.data = []
        obj.align = ['center', 'center', 'center', 'center', 'center', 'center', 'center']
        obj.columnWidth = [40, 160, 50, 50, 90, 80, 110]
        let width = 350 / customHeadContent.length
        let initIndex = 4

        customHeadContent.forEach(() => {
          obj.align.push('center')
          ++initIndex
          obj.columnWidth.splice(initIndex, 0, width);
        })
        scheduleEl.forEach(item => {
          let entity = []
          let flag = item.shift + item.productionLineId + item.procedureId
          const detail = outDetail[flag];
          if (detail === undefined || detail === null) {
            return;
          }
          // 当前产出/班次目标产出
          let target = item.humanEfficiency * item.manpower
          entity.push(item.shift, item.productionLineName, item.humanEfficiency, item.manpower, item.leader)
          //计算总数
          let total = 0;
          detail.forEach(item => {
            total += item
            entity.push(item)
          })
          //计算达成率
          entity.push(total, calcPercentage(total, target, 2) + '%')
          obj.data.push(entity)
        })
        this.tableHeads.push({
          head: customHeadContent,
          configData: obj
        })
      }
      console.log("tableData:", this.tableHeads)
    }
  }
}
</script>

<style lang="scss">
.boxContent {
  padding: 15px;
  height: 100%;
}

.boxContent__header {
  margin: -20px auto 0px;
  height: 51px;
  width: 274px;
  background: url('~@/assets/board/rectangle.png') 100% no-repeat;
  background-size: cover;
  text-align: center;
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

.boxContent__table {
  height: 100%;
  width: 100%;
}

.table_header {
  display: flex;
  flex-direction: row;
  height: 40px;
  width: 930px;
}

.table_end {
  height: 430px;
  width: 930px;
}

.table_header_content {
  display: flex;
  flex-direction: row;
  align-items: center;
}

.table_header_item {
  text-align: center;
  width: 100%;
}

</style>
