<template>
  <box-content>
    <flex :fit="false" inline justify="space-between" class="warning-header">
      <div style="color: #FFFEFE">不良预警</div>
      <div style="color: #BDDEF9" @click="toListPage">查看全部</div>
    </flex>
    <div class="warning-content">
      <dv-scroll-board :config="scrollConfig" style="width: 100%; height: 160px;"/>
    </div>
  </box-content>
</template>

<script>
import BoxContent from "@/components/ReportPage/components/BoxContent";
import {mapGetters} from "vuex";
import {calcPercentage} from "@/utils";

export default {
  name: "EquipmentNgWarning",
  components: {BoxContent},
  computed: {
    ...mapGetters({
      equipmentYieldWarningList: 'productionKanban/equipmentYieldWarningList'
    }),
    scrollConfig() {
      return {
        header: ['不良预警', '不良率', '时间'],
        columnWidth: [180, 100, 150],
        headerBGC: '#031849',
        rowNum: 4,
        headerHeight: 40,
        oddRowBGC: 'transparent',
        evenRowBGC: 'transparent',
        align: ['left', 'center', 'center'],
        data: this.equipmentYieldWarningList.map(item => {
          return [item.equipmentName, calcPercentage(1, item.currentYield) + '%', item.warningTime.substring(10)]
        })
      }
    }
  },
  methods: {
    toListPage() {
      this.$router.push('/warning/equipmentYield')
    }
  }
}
</script>

<style scoped>
.warning-header {
  padding: 10px 10px 20px;
  width: calc(100% - 20px);
  font-size: 18px !important;
}
</style>
