<template>
  <div class="product">
    <div class="title">
      <span>
        <img src="@/assets/kbss/titleImg.png" alt="" />
        <span>产品产量</span>
      </span>
      <span>
        <el-button
          type="text"
          icon="el-icon-s-tools"
          @click="onEdit()"
        ></el-button>
      </span>
    </div>
    <div class="search">
      <el-radio-group v-model="radio" @change="radioChange()">
        <el-radio-button label="yesterday">昨日</el-radio-button>
        <el-radio-button label="week">本周</el-radio-button>
        <el-radio-button label="month">本月</el-radio-button>
        <el-radio-button label="year">本年</el-radio-button>
      </el-radio-group>
      <el-date-picker
        v-model="calendar"
        type="daterange"
        range-separator="至"
        start-placeholder="开始日期"
        end-placeholder="结束日期"
        style="width: 200px"
        @change="calendarChange()"
        value-format="yyyy-MM-dd HH:mm:ss"
      ></el-date-picker>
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
    <el-dialog
      :visible.sync="visible"
      title="选择产品"
      :before-close="handleClose"
      width="500px"
      append-to-body
    >
      <EditsVue @close="handleClose" ref="editsVue" />
    </el-dialog>
  </div>
</template>
<script>
  import { manageKanbanQuery } from '@/api/andon/kbss'
  import EditsVue from './productEdit.vue'
  const tableConfig = {
    waitTime: 1000,
    rowNum: 9,
    headerBGC: '#081E50',
    oddRowBGC: 'transparent',
    evenRowBGC: 'transparent',
    align: ['left', 'left'],
    columnWidth: ['120', '240', '80']
  }
  export default {
    components: {
      EditsVue
    },
    data() {
      return {
        radio: 'yesterday',
        calendar: '',
        title: '今日已解决',
        tableHeaderConfig: [
          { title: '物料编码', width: 120 },
          { title: '物料名称', width: 240 },
          { title: '产量', width: 80 }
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
        visible: false
      }
    },
    mounted() {
      this.getData()
    },
    methods: {
      getData() {
        let data = {
          manageKanbanQueryType: 'productOutputHandle',
          timeQueryType: this.radio,
          timeInterval: this.calendar
        }
        manageKanbanQuery(data).then((res) => {
          let arrlistresult = []
          res.data.map((item) => {
            let arrlist = [item.code, item.name, item.yield]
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
        })
      },
      radioChange() {
        this.calendar = ''
        this.getData()
      },
      calendarChange() {
        if (this.calendar) {
          this.radio = 'calendar'
        } else {
          this.radio = 'yesterday'
        }

        this.getData()
      },
      onEdit() {
        this.visible = true
        setTimeout(() => {
          this.$refs.editsVue.echoData(this.config.data)
        })
      },
      handleClose() {
        this.getData()
        this.visible = false
      }
    }
  }
</script>
<style lang="scss" scoped>
  .title {
    align-items: center;
    color: #4f4f4f;
    font-size: 16px;
    padding: 17px 0;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    span:nth-child(1) {
      display: flex;
      align-items: center;
    }
    img {
      width: 30px;
      height: 30px;
      margin-right: 10px;
    }
    button {
      font-size: 20px;
      color: #000000;
    }
  }
  .search {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    .el-input__icon {
      display: none !important;
    }
  }
  .boxContent__body {
    height: calc(100% - 70px);
    width: 100%;
    padding-top: 20px;
  }
  .table_header {
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
    height: 34px;
  }
  .table_header_item {
    text-align: left;
    font-size: 14px;
    background: #f0f0f0;
    color: #424242;
    line-height: 34px;
    font-weight: 500;
    padding-left: 10px;
  }
</style>
<style>
  .search .el-icon-date {
    display: none !important;
  }
</style>
<style lang="scss">
  .product .dv-scroll-board .rows .ceil {
    color: #949494;
  }
</style>
