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
      <div class="productionReportTitle">安灯汇总看板</div>
      <div class="productionReportTime"></div>
    </div>
    <!-- <div class="title_box">
      <div class="back" style="justify-self: left" @click="back">返回</div>
      <h1 class="title">安灯汇总看板</h1>
      <div></div>
    </div> -->
    <div class="statistics_box">
      <div>
        <p style="color: #ff9b49">{{ statisticsData.total }}</p>
        <p>今日安灯数量</p>
      </div>
      <div>
        <p style="color: #14ca93">{{ statisticsData.resolved }}</p>
        <p>今日已解决数量</p>
      </div>
      <div>
        <p style="color: #ed2929">{{ statisticsData.unresolved }}</p>
        <p>今日未解决数量</p>
      </div>
    </div>
    <div class="table_box">
      <div class="unresolved_table">
        <Unresolved ref="unresolved" />
      </div>
      <div class="resolved_table">
        <Resolved ref="resolved" />
      </div>
    </div>
  </report-page>
</template>
<script>
  import ReportPage from '@/components/BulletinPage'
  import Resolved from './components/resolved.vue'
  import Unresolved from './components/unresolved.vue'
  import { getAll, getRemoved, getUnRemoved } from '@/api/andon/bulletin'
  export default {
    components: { ReportPage, Resolved, Unresolved },
    data() {
      return {
        statisticsData: {
          total: 0,
          resolved: 0,
          unresolved: 0
        }
      }
    },
    created() {
      this.getAllData()
      this.getRemovedData()
      this.getUnRemovedData()
    },
    methods: {
      getAllData() {
        getAll().then((res) => {
          if (res.data.length > 0) {
            this.statisticsData.total = res.data.length
          }
        })
      },
      getRemovedData() {
        getRemoved().then((res) => {
          if (res.data.length > 0) {
            this.$refs.resolved.getData(res)
            this.statisticsData.resolved = res.data.length
          }
        })
      },
      getUnRemovedData() {
        getUnRemoved().then((res) => {
          console.log(res)
          if (res.data.length > 0) {
            this.$refs.unresolved.getData(res)
            this.statisticsData.unresolved = res.data.length
          }
        })
      },
      back() {
        this.$router.push('/index')
      }
    }
  }
</script>
<style lang="scss" scoped>
  .title_box {
    background: url('../../../assets/bulletin/top.png');
    background-size: cover;
    font-size: $report-title-font-size;
    color: $report-title-font-color;
    display: flex;
    div {
      flex: 1;
      text-align: center;
    }
  }
  .title {
    text-align: center;
    font-size: 30px;
    height: 80px;
  }
  .statistics_box {
    width: 100%;
    height: calc(30% - 20px);
    display: grid;
    justify-content: center;
    grid-template-columns: 540px 540px 540px;
    grid-template-rows: 50px 0;
    grid-gap: 60px;
    div {
      width: 543px;
      height: 252px;
      background: url('~@/assets/bulletin/1.png') 100% 100%;
      grid-gap: 10px;
      p {
        font-size: 25px;
        font-weight: 600;
        text-align: center;
      }
      p:nth-child(1) {
        font-size: 50px;
        font-weight: 600;
      }
    }
  }
  .table_box {
    display: flex;
    width: 100%;
    height: calc(63% - 40px);
    display: grid;
    justify-content: center;
    grid-template-columns: 810px 920px;
    grid-template-rows: 92px 460px;
    grid-gap: 10px;

    // .resolved_table {
    //   flex: 1;
    //   background: #fff;
    // }
    // .unresolved_table {
    //   flex: 1;
    //   background: #fff;
    //   margin-right: 5px;
    // }
  }
</style>
<style lang="scss" scoped>
  .productionReportHeader {
    background: url('../../../assets/bulletin/top.png');
    display: inline-grid;
    grid-template-columns: 1fr 1fr 1fr;
    grid-template-rows: 75px 460px;
    align-items: end;
    justify-items: center;
    width: calc(100% - 80px);
    height: 100px;
    padding-left: 40px;
    padding-right: 40px;
    padding-bottom: 50px;
  }
  .productionReportBack {
    font-size: 28px;
    color: #8ab0f6;
  }
  .productionReportTitle {
    font-size: $report-title-font-size;
    color: $report-title-font-color;
  }
  .productionReportTime {
    font-size: 28px;
    color: #8ab0f6;
  }
</style>
<style>
  /* .table_box .row-item:nth-child(even) {
    background: #0c265a !important;
  } */
</style>
