<template>
  <div>
    <statistics-card title="治具保养预警">
      <template>
        <div>
          <custom-count-up
            :value="laserYieldWarningNum"
            suffix="次"
            suffix-font-size="14px"
            suffix-font-color="darkgray"
            sup
          />
          <flex
            style="height: 100px; color: darkgray"
            inline
            direction="column"
            justify="space-evenly"
            align-items="center"
          >
            <div>达到预警阈值的治具</div>
            <el-button style="width: 180px" type="primary" @click="showDetail">
              查看明细
            </el-button>
            <div>取数时间：{{ getStatisticsTime }}</div>
          </flex>
        </div>
      </template>
    </statistics-card>
  </div>
</template>

<script>
  import CustomCountUp from '@/components/CountUp'
  import { getGaugeUpkeepWarningTotal } from '@/api/warning'
  import dayjs from 'dayjs'

  export default {
    name: 'LaserYieldWarningStatistics',
    components: { CustomCountUp },
    data() {
      return {
        timer: undefined,
        laserYieldWarningNum: 0,
        getStatisticsTime: '',
        equipmentIds: []
      }
    },
    methods: {
      getLaserYieldWarning() {
        getGaugeUpkeepWarningTotal().then((res) => {
          this.laserYieldWarningNum = res.data
          this.getStatisticsTime = dayjs().format('YYYY-MM/DD HH:mm:ss')
        })
      },
      showDetail() {
        this.$router.push({
          name: 'Service',
          params: {
            equipmentIds: this.equipmentIds
          }
        })
      }
    },
    mounted() {
      this.getLaserYieldWarning()
      this.timer = setInterval(this.getLaserYieldWarning, 60000)
    },
    beforeDestroy() {
      clearInterval(this.timer)
    }
  }
</script>

<style scoped></style>
