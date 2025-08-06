<template>
  <div>
    <statistics-card title="CCD良率预警" icon="el-icon-s-tools" @action="showEquipSettingPage">
      <template>
        <div>
          <custom-count-up :value="equipmentYieldWarningNum"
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
    <!-- 设备良率预警设置 -->
    <warning-statistics-settings v-if="settingsShow"
                                 @submit="equipmentChange"
                                 @cancel="closeEquipmentSettingPage"
    />
  </div>
</template>

<script>
import CustomCountUp from "@/components/CountUp"
import {todayEquipmentYieldCount} from "@/api/warning"
import dayjs from "dayjs"
import WarningStatisticsSettings from "@/views/index/equipmentYield/components/WarningStatisticsSettings";

export default {
  name: "EquipmentYieldWarningStatistics",
  components: {WarningStatisticsSettings, CustomCountUp},
  data() {
    return {
      timer: undefined,
      equipmentYieldWarningNum: 0,
      getStatisticsTime: '',
      equipmentIds: [],
      settingsShow: false
    }
  },
  methods: {
    showEquipSettingPage() {
      this.settingsShow = true
    },
    closeEquipmentSettingPage() {
      this.settingsShow = false
    },
    getGaugeYieldWarning() {
      let data = {
        equipmentIds: this.equipmentIds,
        reportType: '1002'
      }
      todayEquipmentYieldCount(data)
        .then(res => {
          this.closeEquipmentSettingPage()
          this.equipmentYieldWarningNum = res.data
          this.getStatisticsTime = dayjs().format('YYYY-MM/DD HH:mm:ss')
        })
    },
    equipmentChange(equipmentIds) {
      this.equipmentIds = equipmentIds
      this.getGaugeYieldWarning()
    },
    showDetail() {
      this.$router.push({
        name: 'EquipmentYield',
        params: {
          equipmentIds: this.equipmentIds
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
