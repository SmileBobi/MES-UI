<template>
  <div class="resolved">
    <div class="boxContent_header">
      <div class="header_title">{{ title }}</div>
    </div>
    <div class="boxContent__body">
      <div class="table_header">
        <div
          class="table_header_item"
          :key="index"
          :style="{ width: item.width + 'px' }"
          v-for="(item, index) in tableHeaderConfig"
        >
          {{ item.title }}
        </div>
      </div>
      <dv-scroll-board :config="config" style="width: 100%; height: 380px" />
    </div>
  </div>
</template>

<script>
  const tableConfig = {
    waitTime: 1000,
    rowNum: 9,
    headerBGC: '#081E50',
    oddRowBGC: 'transparent',
    evenRowBGC: 'transparent',
    align: [
      'center',
      'center',
      'center',
      'center',
      'center',
      'center',
      'center'
    ],
    columnWidth: ['120', '80', '80', '150', '200', '120', '120']
  }
  export default {
    data() {
      return {
        title: '今日已解决',
        tableHeaderConfig: [
          { title: '设备编码', width: 120 },
          { title: '状态', width: 80 },
          { title: '机种', width: 80 },
          { title: '呼叫时间', width: 150 },
          { title: '签到时间', width: 200 },
          { title: '维修时长', width: 120 },
          { title: '维修人', width: 120 }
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
        }
      }
    },
    methods: {
      getData(res) {
        console.log(res)
        let arrlistresult = []
        res.data.map((item) => {
          let arrlist = [
            item.deviceId,
            '已解决',
            item.machineType,
            item.alarmTime,
            this.getTime(item.signInDuration),
            this.getTime(item.dealDuration),
            item.removePersonalName
          ]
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
      },
      getTime(time) {
        // 转换为式分秒
        let h = parseInt((time / 60 / 60) % 24)
        h = h < 10 ? '0' + h : h
        let m = parseInt((time / 60) % 60)
        m = m < 10 ? '0' + m : m
        let s = parseInt(time % 60)
        s = s < 10 ? '0' + s : s
        let transformation = h + ':' + m + ':' + s
        // 作为返回值返回
        return transformation
      }
    }
  }
</script>

<style lang="scss">
  .resolved {
    padding: 15px;
    height: 560px;
    background: url('~@/assets/bulletin/3.png') 100% 100%;

    .boxContent_header {
      margin-top: -10px;
      margin-bottom: -10px;
      height: 100px;
      width: 100%;
      text-align: center;
    }

    .header_title {
      font-weight: normal;
      color: #9bffc2;
      line-height: 100px;
      font-size: 28px;
      text-align: center;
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
      font-size: 20px;
      background: #003496;
      line-height: 52px;
    }
  }
</style>
