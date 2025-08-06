<template>
  <div class="boxContent">
    <div class="boxContent_header">
      <div class="header_title">{{ title }}</div>
    </div>
    <div class="boxContent__body">
      <div class="table_header">
        <div class="table_header_item" :key="index" :style="{ width: item.width + 'px' }"
             v-for="(item,index) in tableHeaderConfig">
          {{ item.title }}
        </div>
      </div>
      <dv-scroll-board :config="config" style="width: 930px;height: 380px"/>
    </div>
  </div>
</template>

<script>
  import {mapGetters} from 'vuex'
  import {getEquipmentOutputDetails} from "@/api/equipment";

  const tableConfig = {
    waitTime: 1000,
    rowNum: 9,
    headerBGC: '#081E50',
    oddRowBGC: 'transparent',
    evenRowBGC: 'transparent',
    align: ['center', 'center', 'center', 'center', 'center'],
    columnWidth: ['70', '150', '80', '80', '120'],
  }
  export default {
    name: "EquipmentOutputDetail",
    computed: {
      ...mapGetters({
        configData: 'productionKanban/configData',
      })
    },
    data() {
      return {
        title: '设备产出明细',
        tableHeaderConfig: [
          {title: '班次', width: 70},
          {title: '设备名称', width: 150},
          {title: 'OK', width: 80},
          {title: 'NG', width: 80},
          {title: '不良率', width: 120}
        ],
        config: {
          waitTime: tableConfig.waitTime,
          rowNum: tableConfig.rowNum,
          headerBGC: tableConfig.headerBGC,
          oddRowBGC: tableConfig.oddRowBGC,
          evenRowBGC: tableConfig.evenRowBGC,
          align: tableConfig.align,
          columnWidth: tableConfig.columnWidth,
          data: []
        },
      }
    },
    methods: {
      init() {
        let data = {
          equipmentOutput: this.configData.equipmentOutput,
          machineTypeId: this.configData.machineTypeId,
          shiftAStartTime: this.configData.shiftAStartTime,
          shiftAEndTime: this.configData.shiftAEndTime,
          shiftBStartTime: this.configData.shiftBStartTime,
          shiftBEndTime: this.configData.shiftBEndTime,
        }
        getEquipmentOutputDetails(data).then(res => {
          if (res.success) {
            let arrlistresult = []
            res.data.map(item => {
              let arrlist = [(item.shift + '班'), item.equipmentName, item.ok, item.ng, (item.badRate + '%')]
              arrlistresult.push(arrlist)
            })
            this.config = {
              waitTime: tableConfig.waitTime,
              rowNum: tableConfig.rowNum,
              headerBGC: tableConfig.headerBGC,
              oddRowBGC: tableConfig.oddRowBGC,
              evenRowBGC: tableConfig.evenRowBGC,
              align: tableConfig.align,
              columnWidth: tableConfig.columnWidth,
              data: arrlistresult
            }
          }
        })
      }
    }
  }
</script>

<style lang="scss">
  .boxContent {
    padding: 15px;
    height: 100%;
  }

  .boxContent_header {
    margin-top: -10px;
    margin-bottom: -10px;
    height: 51px;
    width: 274px;
    text-align: left;
  }

  .header_title {
    font-size: 18px;
    font-weight: normal;
    color: #E1F0FD;
    line-height: 51px;
  }

  .boxContent__body {
    height: calc(100% - 70px);
    width: 100%;
  }

  .table_header {
    display: flex;
    flex-direction: row;
    align-items: center;
    height: 40px;
  }

  .table_header_item {
    text-align: center;
  }

</style>
