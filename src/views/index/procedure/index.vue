<template>
  <div>
    <statistics-card :title="contentData.name">
      <template>
        <div>
          <custom-count-up
            :value="contentData.warningCounts"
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
            <div>当天8:00~现在的良率预警</div>
            <el-button
              style="width: 180px"
              type="primary"
              @click="showDetail(contentData.name)"
            >
              查看明细
            </el-button>
            <div>取数时间：{{ contentData.latestTime }}</div>
          </flex>
        </div>
      </template>
    </statistics-card>
  </div>
</template>

<script>
  import CustomCountUp from '@/components/CountUp'

  export default {
    props: {
      contentData: { type: Object, required: true }
    },
    components: { CustomCountUp },
    data() {
      return {
        timer: undefined,
        laserYieldWarningNum: 0,
        getStatisticsTime: ''
      }
    },
    methods: {
      showDetail(name) {
        this.$router.push({
          name: 'Statistics',
          params: {
            name: name
          }
        })
      }
    }
  }
</script>

<style scoped></style>
