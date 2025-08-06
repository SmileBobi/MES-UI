<template>
  <div class="common-container">
    <div v-permissions="'CheckTimeBut'">
      <i class="el-icon-s-tools" style="font-size: 30px" @click="onSwitch"></i>
    </div>
    <div>
      <h2>模治具预警</h2>
      <div style="display: flex">
        <gauge-yield-warning-statistics
          style="width: 300px; margin: 10px"
          v-permissions="'GaugeYieldWarningStatistics'"
        />
        <maintenance-warning-statistics
          style="width: 300px; margin: 10px"
          v-permissions="'LaserYieldWarningStatistics'"
        />
        <service-warning-statistics
          style="width: 300px; margin: 10px"
          v-permissions="'LaserYieldWarningStatistics'"
        />
      </div>
    </div>
    <div v-show="procedureData.length > 0">
      <h2>工序良率预警</h2>
      <div style="display: flex; flex-wrap: wrap; margin: ">
        <procedure-warning-statistics
          v-for="item in procedureData"
          :key="item.index"
          style="width: 300px; margin: 10px"
          :contentData="item"
        />
      </div>
    </div>
    <div style="width: 100%" v-show="chartData.length > 0">
      <div
        style="
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
        "
      >
        <h2>趋势图</h2>
        <el-radio-group v-model="radio" @input="timeInput()">
          <el-radio-button label="1">过去24小时</el-radio-button>
          <el-radio-button label="2">过去30天</el-radio-button>
        </el-radio-group>
      </div>
      <trendchart-warning-statistics
        style="width: 100%; margin-right: 20px"
        :chartData="chartData"
      />
    </div>
    <el-dialog
      title="系统设置"
      :visible.sync="dialogVisible"
      width="30%"
      :before-close="handleClose"
    >
      <p v-for="item in switchData" :key="item.index">
        {{ item.category }}
        <el-switch
          v-model="item.status"
          @change="checkTime(item)"
          active-value="1"
          inactive-value="0"
        ></el-switch>
      </p>
    </el-dialog>
  </div>
</template>

<script>
  // import EquipmentYieldWarningStatistics from '@/views/index/equipmentYield/EquipmentYieldWarningStatistics'
  import GaugeYieldWarningStatistics from '@/views/index/gaugeYield/GaugeYieldWarningStatistics'
  // import LaserYieldWarningStatistics from '@/views/index/laserYield/LaserYieldWarningStatistics'
  import MaintenanceWarningStatistics from '@/views/index/maintenance/MaintenanceWarningStatistics'
  import ServiceWarningStatistics from '@/views/index/service/serviceWarningStatistics'
  import ProcedureWarningStatistics from '@/views/index/procedure/index'
  import TrendchartWarningStatistics from '@/views/index/trendChart/index'

  import {
    queryStatisticsls,
    queryStatisticsPicture,
    edit,
    listAll
  } from '@/api/warning'
  export default {
    name: 'index',
    components: {
      // EquipmentYieldWarningStatistics,
      GaugeYieldWarningStatistics,
      // LaserYieldWarningStatistics,
      MaintenanceWarningStatistics,
      ServiceWarningStatistics,
      ProcedureWarningStatistics,
      TrendchartWarningStatistics
    },
    data() {
      return {
        procedureData: [],
        chartData: [],
        radio: '1',
        value: false,
        dialogVisible: false,
        switchData: []
      }
    },

    mounted() {
      this.getQueryStatisticsls()
      this.getTrendChart()
    },
    methods: {
      onSwitch() {
        this.initSwitch()
      },
      handleClose() {
        this.dialogVisible = false
      },
      initSwitch() {
        listAll().then((res) => {
          this.dialogVisible = true
          this.switchData = res.data
        })
      },
      checkTime(item) {
        let data = {
          category: item.category,
          status: item.status
        }

        edit(data).then((res) => {
          this.$message.success('操作成功')
          this.initSwitch()
        })
      },
      timeInput() {
        this.getTrendChart()
      },
      getQueryStatisticsls() {
        queryStatisticsls().then((res) => {
          this.procedureData = res.data
        })
      },
      getTrendChart() {
        let data = {
          dayFlag: this.radio
        }
        queryStatisticsPicture(data).then((res) => {
          console.log(res)
          this.chartData = res.data
        })
      }
    }
  }
</script>

<style scoped></style>
