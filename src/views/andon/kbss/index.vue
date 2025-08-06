<template>
  <report-page>
    <div class="productionReportHeader">
      <div
        class="productionReportBack"
        style="justify-self: left"
        @click="back"
      >
        返回
      </div>
      <div class="productionReportTitle">生产管理看板</div>
      <div class="productionReportTime">{{ timeStr }}</div>
    </div>
    <div style="height: calc(100% - 100px)">
      <div class="one-row">
        <div class="box">
          <!-- 机种产量 -->
          <Machine />
        </div>
        <div class="box">
          <!-- 产品产量 -->
          <Product />
        </div>
        <div class="box">
          <!--机种产量趋势-->
          <Machinechart />
        </div>
      </div>
      <div class="two-row">
        <div class="box">
          <!-- 产量达成率 -->
          <Rate />
        </div>
        <div class="box">
          <!-- 产量达成率趋势 -->
          <Rateschart />
        </div>
        <div class="box">
          <!--不良统计-->
          <Rejection />
        </div>
        <div class="box">
          <!--设备宕机次数统计-->
          <Downtime />
        </div>
      </div>
    </div>
  </report-page>
</template>
<script>
  import ReportPage from '@/components/KbssPage'
  import dayjs from 'dayjs'
  import Machine from './components/machine.vue'
  import Machinechart from './components/machinechart.vue'
  import Product from './components/product.vue'
  import Rate from './components/rates.vue'
  import Rateschart from './components/rateschart.vue'
  import Rejection from './components/rejection.vue'
  import Downtime from './components/downtime.vue'
  export default {
    components: {
      ReportPage,
      Machine,
      Machinechart,
      Product,
      Rate,
      Rateschart,
      Rejection,
      Downtime
    },
    data() {
      return {
        timeStr: ''
      }
    },
    created() {
      this.timer = setInterval(() => {
        this.timeStr = dayjs().format('YYYY-M-DD HH:mm')
      }, 1000)
    },
    methods: {
      back() {
        this.$router.push('/index')
      }
    }
  }
</script>
<style lang="scss" scoped>
  .productionReportHeader {
    display: inline-grid;
    grid-template-columns: 1fr 1fr 1fr;
    grid-template-rows: 75px 0;
    align-items: end;
    width: calc(100% - 80px);
    height: 100px;
    padding-left: 40px;
    padding-right: 40px;
    background: #fff;
  }

  .productionReportBack {
    font-size: 28px;
    color: #000;
  }

  .productionReportTitle {
    font-size: $report-title-font-size;
    color: #000;
    text-align: center;
  }

  .productionReportTime {
    font-size: 28px;
    color: #000;
    text-align: right !important;
  }
  .one-row {
    padding-top: 20px;
    width: 100%;
    height: calc(63% - 140px);
    display: grid;
    justify-content: center;
    grid-template-columns: 490px 490px 900px;
    grid-template-rows: 460px 0;
    grid-gap: 20px;
  }
  .two-row {
    width: 100%;
    height: 37%;
    display: grid;
    justify-content: center;
    grid-template-columns: 340px 840px 380px 300px;
    grid-template-rows: 460px 0;
    grid-gap: 20px;
  }
  .box {
    background: #fff;
    padding: 0 27px;
  }
</style>
