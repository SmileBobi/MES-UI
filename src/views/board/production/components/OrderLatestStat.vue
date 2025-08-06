<template>
  <box-content
    :body-styles="{'border-image-source': 'linear-gradient(to right, red 20%, green 20%, green 40%, blue 40%, blue 60%, maroon 60%, maroon 80%, chocolate 80%)'}">
    <div class="stat-container">
      <div style="color: #E29359">{{ orderId }}</div>
      <div style="color: #E29359">{{ materialCode }}</div>
      <div style="color: #E29359">{{ completionRate }}</div>
      <div>订单编号</div>
      <div>物料编号</div>
      <div>达成率</div>
    </div>
  </box-content>
</template>

<script>
import BoxContent from "@/components/ReportPage/components/BoxContent";
import {mapGetters} from "vuex";
import {packageOrderLatestStat} from '@/api/report/report'
import {calcPercentage} from '@/utils'

export default {
  name: "OrderLatestStat",
  components: {BoxContent},
  data() {
    return {
      orderId: '-',
      materialCode: '-',
      accomplishQuantity: 0,
      plannedQuantity: 0,
    }
  },
  computed: {
    ...mapGetters({
      configData: 'productionKanban/configData',
    }),
    completionRate() {
      return calcPercentage(this.accomplishQuantity, this.plannedQuantity,2) + '%'
    }
  },
  watch: {
    configData() {
      this.getPackageOrderLatestStat()
    }
  },
  methods: {
    getPackageOrderLatestStat() {
      packageOrderLatestStat({machineTypeId: this.configData.machineTypeId}).then(res => {
        if (res.data !== null) {
          this.plannedQuantity = res.data.plannedQuantity
          this.accomplishQuantity = res.data.accomplishQuantity
          this.materialCode = res.data.materialCode
          this.orderId = res.data.orderId
        }
      })
    }
  }
}
</script>
<style scoped>
.stat-container {
  display: grid;
  width: 100%;
  height: 100%;
  grid-template-rows: 1fr 1fr;
  grid-template-columns: 1fr 1fr 1fr;
  align-items: center;
  justify-items: center;
}
</style>
