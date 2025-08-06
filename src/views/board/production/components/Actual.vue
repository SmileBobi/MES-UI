<template>
  <box-content
    :body-styles="{'border-image-source': 'linear-gradient(to right, red 20%, green 20%, green 40%, blue 40%, blue 60%, maroon 60%, maroon 80%, chocolate 80%)'}">
    <div class="actual-container">
      <div style="color: #E29359">{{ shiftAOutput }}</div>
      <div style="color: #E29359">{{ shiftBOutput }}</div>
      <div class="line" style="grid-column: 3 / 4"></div>
      <div style="color: #56BCAC">{{ shiftAAttendanceRate + `%` }}</div>
      <div style="color: #56BCAC">{{ shiftBAttendanceRate + `%` }}</div>
      <div class="line" style="grid-column: 6 / 7"></div>
      <div style="color: #A09BFC">{{ shiftAAchievingRate + `%` }}</div>
      <div style="color: #A09BFC">{{ shiftBAchievingRate + `%` }}</div>
      <div class="line" style="grid-column: 9 / 10"></div>
      <div style="color: #FF6060">{{ equipmentYieldWarningCount }}</div>
      <div>A班生产数</div>
      <div>B班生产数</div>
      <div>A班出勤率</div>
      <div>B班出勤率</div>
      <div>A班达成率</div>
      <div>B班达成率</div>
      <div>不良预警</div>
    </div>
  </box-content>
</template>

<script>
import BoxContent from "@/components/ReportPage/components/BoxContent";
import {mapGetters} from "vuex";

export default {
  name: "Actual",
  components: {BoxContent},
  computed: {
    ...mapGetters({
      shiftAAttendanceRate: 'productionKanban/shiftAAttendanceRate',
      shiftBAttendanceRate: 'productionKanban/shiftBAttendanceRate',
      equipmentYieldWarningCount: 'productionKanban/equipmentYieldWarningCount',
      shiftAOutput: 'productionKanban/shiftAOutput',
      shiftBOutput: 'productionKanban/shiftBOutput',
      shiftAAchievingRate: 'productionKanban/shiftAAchievingRate',
      shiftBAchievingRate: 'productionKanban/shiftBAchievingRate',
    })
  }
}
</script>

<style scoped>
.actual-container {
  display: grid;
  width: 100%;
  height: 100%;
  grid-template-rows: 1fr 1fr;
  grid-template-columns: 1fr 1fr 1px 1fr 1fr 1px 1fr 1fr 1px 1fr;
  align-items: center;
  justify-items: center;
}

.line {
  width: 1px;
  height: 100%;
  opacity: 0.5;
  background: linear-gradient(244deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 1) 50%, rgba(255, 255, 255, 0) 100%);
  grid-row: 1 / 3;
}
</style>
