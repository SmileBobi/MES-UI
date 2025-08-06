<template>
  <div>
    <statistics-card title="激光焊接良率预警" icon="el-icon-s-tools" @action="showLaserSettingPage">
      <template>
        <div>
          <custom-count-up :value="laserYieldWarningNum"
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
    <!-- 激光焊接设备良率预警设置 -->
    <warning-statistics-settings v-if="settingsShow"
                                 @submit="laserChange"
                                 @cancel="closeLaserSettingPage"
    />
  </div>
</template>

<script>
import CustomCountUp from "@/components/CountUp"
import {todayEquipmentYieldCount, todayGaugeYieldCount} from "@/api/warning"
import dayjs from "dayjs"
import WarningStatisticsSettings from "@/views/index/laserYield/components/LaserSettings";

export default {
  name: "LaserYieldWarningStatistics",
  components: {WarningStatisticsSettings, CustomCountUp},
  data() {
    return {
      timer: undefined,
      laserYieldWarningNum: 0,
      getStatisticsTime: '',
      equipmentIds: [],
      settingsShow: false
    }
  },
  methods: {
    showLaserSettingPage() {
      this.settingsShow = true
    },
    closeLaserSettingPage() {
      this.settingsShow = false
    },
    getLaserYieldWarning() {
      let data = {
        equipmentIds: this.equipmentIds,
        reportType: '1005'
      }
      todayEquipmentYieldCount(data)
        .then(res => {
          this.closeLaserSettingPage()
          this.laserYieldWarningNum = res.data
          this.getStatisticsTime = dayjs().format('YYYY-MM/DD HH:mm:ss')
        })
    },
    laserChange(equipmentIds) {
      this.equipmentIds = equipmentIds
      this.getLaserYieldWarning()
    },
    showDetail() {
      this.$router.push({
        name: 'LaserYield',
        params: {
          equipmentIds: this.equipmentIds
        }
      })
    }
  },
  mounted() {
    this.getLaserYieldWarning()
    this.timer = setInterval(this.getLaserYieldWarning, 60000);
  },
  beforeDestroy() {
    clearInterval(this.timer)
  }
}
</script>

<style scoped>

</style>
