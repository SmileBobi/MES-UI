<template>
  <box-content>
<!--  <box-content background-color="#071e53">-->
    <div class="target-container">
      <div class="target-a">A班目标：{{ shiftATargetOutput || '—' }}</div>
      <div class="target-a">A班出勤：{{ shiftAActualAttendance || '—' }}</div>
      <div class="target-b">B班目标：{{ shiftBTargetOutput || '—' }}</div>
      <div class="target-b">B班出勤：{{ shiftBActualAttendance || '—' }}</div>
    </div>
  </box-content>
</template>

<script>
import BoxContent from "@/components/ReportPage/components/BoxContent";
import {mapGetters} from "vuex";
import store from "@/store"

export default {
  name: "Target",
  components: {BoxContent},
  computed: {
    ...mapGetters({
      shiftAActualAttendance: 'productionKanban/shiftAActualAttendance',
      shiftBActualAttendance: 'productionKanban/shiftBActualAttendance',
      shiftATargetOutput: 'productionKanban/shiftATargetOutput',
      shiftBTargetOutput: 'productionKanban/shiftBTargetOutput',
    })
  },
  methods: {
  }
}
</script>

<style scoped>
.target-container {
  /*background: radial-gradient(circle, #122358 0%, #080F27 100%);*/
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  width: calc(100% - 35px);
  height: 100%;
  align-items: center;
  justify-items: start;
  padding-left: 35px;
}

.target-a {
  color: #93B6F5;
}

.target-b {
  color: #E69D81;
}
</style>
