<template>
  <div>
    <statistics-card title="模治具良率预警" icon="el-icon-s-tools" @action="showGaugeSettingPage">
      <template>
        <div>
          <custom-count-up :value="gaugeYieldWarningNum"
                           suffix="次"
                           suffix-font-size="14px"
                           suffix-font-color="darkgray"
                           sup/>
          <flex style="height: 100px; color: darkgray"
                inline
                direction="column"
                justify="space-evenly"
                align-items="center"
          >
            <div>当天8:00-现在的良率预警</div>
            <el-button style="width: 180px" type="primary" @click="showDetail">查看明细</el-button>
            <div>取数时间：{{ getStatisticsTime }}</div>
          </flex>
        </div>
      </template>
    </statistics-card>
    <!-- 模治具良率预警设置 -->
    <warning-statistics-settings v-if="settingsShow"
                                 @submit="gaugeChange"
                                 @cancel="closeGaugeSettingPage"
    />
  </div>
</template>

<script>
import CustomCountUp from "@/components/CountUp"
import {todayGaugeYieldCount} from "@/api/warning"
import dayjs from "dayjs"
import WarningStatisticsSettings from "@/views/index/gaugeYield/components/GaugeSettings";

export default {
  name: "GaugeYieldWarningStatistics",
  components: {WarningStatisticsSettings, CustomCountUp},
  data() {
    return {
      timer: undefined,
      gaugeYieldWarningNum: 0,
      getStatisticsTime: '',
      gaugeCodes: [],
      settingsShow: false
    }
  },
  methods: {
    showGaugeSettingPage() {
      this.settingsShow = true
    },
    closeGaugeSettingPage() {
      this.settingsShow = false
    },
    getGaugeYieldWarning() {
      let data = {
        gaugeCodes: this.gaugeCodes
      }
      todayGaugeYieldCount(data)
        .then(res => {
          this.closeGaugeSettingPage()
          this.gaugeYieldWarningNum = res.data
          this.getStatisticsTime = dayjs().format('YYYY-MM/DD HH:mm:ss')
        })
    },
    gaugeChange(gaugeCodes) {
      this.gaugeCodes = gaugeCodes
      this.getGaugeYieldWarning()
    },
    showDetail() {
      this.$router.push({
        name: 'GaugeYield',
        params: {
          gaugeCodes: this.gaugeCodes
        }
      })
    }
  },
  mounted() {
    this.getGaugeYieldWarning()
    this.timer = setInterval(this.getGaugeYieldWarning, 60000);
  },
  beforeDestroy() {
    clearInterval(this.timer)
  }
}
</script>

<style scoped>

</style>
