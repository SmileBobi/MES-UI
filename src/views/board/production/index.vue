<template>
  <report-page>
    <dv-loading v-if="loading">Loading...</dv-loading>
    <!--标题头-->
    <div class="productionReportHeader">
      <div class="productionReportBack" style="justify-self: left" @click="back">返回</div>
      <div class="productionReportTitle">{{ title }}</div>
      <div class="productionReportTime" style="justify-self: right">{{ timeStr }}</div>
    </div>
    <el-image :src="require('@/assets/board/title-line.png')" style="width: 100%"></el-image>

    <div style="height: calc(100% - 100px)">

      <div class="one-row">
        <div class="box">
          <!-- 今日数据 -->
          <target ref="targetRef"/>
        </div>
        <div class="box">
          <!-- 今日数据右边 -->
          <actual/>
        </div>
        <div class="box">
          <!--订单进度-->
          <OrderLatestStat/>
        </div>
        <div class="box">
          <!-- 设备产出明细 -->
          <EquipmentOutputDetail ref="equipmentOutputDetail"></EquipmentOutputDetail>
        </div>
        <div class="box">
          <!-- 产线产出明细 -->
          <ProductOutDetail ref="productOutDetail"></ProductOutDetail>
        </div>
        <div style="height: 100%;">
          <div style="height: 50%" class="box">
            <!-- 不良预警 -->
            <equipment-ng-warning/>
          </div>
          <div style="height: 45%;margin-top:5%;" class="box">
            <!-- 工序不良比例 -->
            <PoorProcessRatio ref="poorProcessRatio"></PoorProcessRatio>
          </div>
        </div>
      </div>

      <div class="two-row">
        <div class="box">
          <!-- 设备不良趋势 -->
          <EquipmentNgTrend ref="equipmentNgTrend"></EquipmentNgTrend>
        </div>
        <div class="box">
          <!-- 工序产量趋势 -->
          <ProduceOutputTrend ref="produceOutputTrend"></ProduceOutputTrend>
        </div>
        <div class="box">
          <!-- 异常原因统计 -->
          <ErrorReasonCensus ref="errorReasonCensus"></ErrorReasonCensus>
<!--          <PoorProcessRatio ref="poorProcessRatio"></PoorProcessRatio>-->
        </div>
      </div>
    </div>
  </report-page>
</template>

<script>
import dayjs from "dayjs";
import ReportPage from "@/components/ReportPage";
import BoxContent from "@/components/ReportPage/components/BoxContent";
import ProductOutDetail from "@/views/board/production/components/ProductOutDetail";
import EquipmentOutputDetail from "@/views/board/production/components/EquipmentOutputDetail";
import store from "@/store"
import {mapGetters} from "vuex";
import Target from "@/views/board/production/components/Target";
import Actual from "@/views/board/production/components/Actual";
import OrderLatestStat from "@/views/board/production/components/OrderLatestStat";
import PoorProcessRatio from "@/views/board/production/components/PoorProcessRatio";
import EquipmentNgWarning from "@/views/board/production/components/EquipmentNgWarning";
import EquipmentNgTrend from "@/views/board/production/components/EquipmentNgTrend";
import ProduceOutputTrend from "@/views/board/production/components/ProduceOutputTrend";
import ErrorReasonCensus from "@/views/board/production/components/ErrorReasonCensus";

export default {
  name: "index",
  components: {
    Actual,
    Target,
    BoxContent,
    ReportPage,
    ProductOutDetail,
    EquipmentNgWarning,
    PoorProcessRatio,
    EquipmentOutputDetail,
    EquipmentNgTrend,
    ProduceOutputTrend,
    OrderLatestStat,
    ErrorReasonCensus,
  },
  data() {
    return {
      loading: true,
      timer: undefined,
      timeStr: '',
      refreshTimer: undefined
    }
  },
  computed: {
    ...mapGetters({
      configData: 'productionKanban/configData',
      machineTypeName: 'productionKanban/machineTypeName'
    }),
    title() {
      return this.machineTypeName + '生产管理看板'
    }
  },
  created() {
    this.timer = setInterval(
      () => {
        this.timeStr = dayjs().format('YYYY-M-DD HH:mm')
      },
      1000
    )
  },
  beforeDestroy() {
    clearInterval(this.timer)
    clearInterval(this.refreshTimer)
  },
  async mounted() {
    let kanbanId = this.$route.query.kanbanId
    await store.dispatch('productionKanban/getKanbanDetail', kanbanId)
    this.refreshData()
    this.refreshTimer = setInterval(this.refreshData, 1000 * 60 * 5)
    this.loading = false
  },
  methods: {
    back() {
      this.$router.go(-1)
    },
    // 刷新数据
    refreshData() {
      this.getDailyStatistics()
      this.getEquipmentYieldWarningList()
      store.dispatch('productionKanban/getProductionCount', this.configData)
      this.getTargetOutput()
      this.$refs.productOutDetail.init()
      this.$refs.poorProcessRatio.init()
      this.$refs.produceOutputTrend.init()
      this.$refs.equipmentNgTrend.init()
      this.$refs.equipmentOutputDetail.init()
      this.$refs.errorReasonCensus.init()
    },
    getDailyStatistics() {
      store.dispatch('productionKanban/getAttendanceDetail', {
        machineTypeId: this.configData.machineTypeId,
        kanbanDate: this.configData.kanbanDate
      })
    },
    getEquipmentYieldWarningList() {
      store.dispatch('productionKanban/getEquipmentYieldWarningList', {
        equipmentIds: this.configData.equipmentYieldWarning,
        warningTimeInterval: [this.configData.statisticsStartTime, this.configData.statisticsEndTime]
      })
    },
    getTargetOutput() {
      store.dispatch('productionKanban/getTargetYieldDetail', {
        machineTypeId: this.configData.machineTypeId,
        kanbanDate: this.configData.kanbanDate
      })
    }
  },
}
</script>

<style lang="scss">
.productionReportHeader {
  display: inline-grid;
  grid-template-columns: 1fr 1fr 1fr;
  align-items: end;
  justify-items: center;
  width: calc(100% - 80px);
  height: 70px;
  padding-left: 40px;
  padding-right: 40px;
}

.productionReportBack {
  font-size: 28px;
  color: #8AB0F6;
}

.productionReportTitle {
  font-size: $report-title-font-size;
  color: $report-title-font-color;
}

.productionReportTime {
  font-size: 28px;
  color: #8AB0F6;
}

.box {
  border: 1px solid #1e3872;
  opacity: 0.7;
  border-radius: 8px;
  background: #001a5e;
}

.one-row {
  width: 100%;
  height: calc(63% - 40px);
  display: grid;
  justify-content: center;
  grid-template-columns: 500px 960px 380px;
  grid-template-rows: 92px 460px;
  grid-gap: 10px;
}

.two-row {
  width: 100%;
  height: 37%;
  display: inline-grid;
  justify-content: center;
  grid-gap: 10px;
  grid-template-columns: 720px 740px 374px;
}

.dv-scroll-board .header {
  font-size: $report-font-size !important;
  color: #9EA8D5;
}

.dv-scroll-board .rows .row-item {
  font-size: 16px !important;
}

</style>
