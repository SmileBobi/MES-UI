<template>
  <div>
    <div class="title">
      <span>
        <img src="@/assets/kbss/titleImg.png" alt="" />
        <span>产量达成率</span>
      </span>
      <span></span>
    </div>
    <div class="select">
      <span>机种名称</span>
      <el-select
        v-model="machineTypeId"
        placeholder="请选择"
        style="width: 155px"
        @change="eidtMachine()"
      >
        <el-option
          v-for="item in options"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        ></el-option>
      </el-select>
    </div>
    <div style="padding: 10px 0">
      <el-radio-group v-model="radio" @change="radioChange()">
        <el-radio-button label="yesterday">昨日</el-radio-button>
        <el-radio-button label="week">本周</el-radio-button>
        <el-radio-button label="month">本月</el-radio-button>
        <el-radio-button label="year">本年</el-radio-button>
      </el-radio-group>
    </div>
    <el-date-picker
      v-model="calendar"
      type="daterange"
      range-separator="至"
      start-placeholder="开始日期"
      end-placeholder="结束日期"
      style="width: 220px"
      @change="calendarChange()"
      value-format="yyyy-MM-dd HH:mm:ss"
    ></el-date-picker>
    <div class="percentage">
      {{ percentageData }}
    </div>
  </div>
</template>
<script>
  import {
    productionAttainmentRate
    // achievementRateHandle
  } from '@/api/andon/kbss'
  import { allMachineType } from '@/api/machineType'
  export default {
    data() {
      return {
        radio: 'yesterday',
        machineTypeId: '',
        calendar: [],
        options: [],
        percentageData: '0%'
      }
    },
    mounted() {
      this.getMachine()
    },
    methods: {
      getMachine() {
        allMachineType().then((res) => {
          this.options = res.data.map((item) => {
            return {
              label: item.name,
              value: item.machineTypeId
            }
          })
          if (this.options.length > 0) {
            this.machineTypeId = this.options[0].value
            this.getData()
          }
        })
      },
      getData() {
        let data = {
          machineTypeId: this.machineTypeId,
          timeQueryType: this.radio
        }
        if (this.calendar && this.calendar.length > 0) {
          data.startTime = this.calendar[0]
          data.endTime = this.calendar[1]
        }
        productionAttainmentRate(data).then((res) => {
          this.percentageData = res.data
        })
      },
      eidtMachine() {
        // let data = {
        //   machineTypeId: this.machineTypeId
        // }
        // achievementRateHandle(data).then((res) => {})
        this.getData()
      },
      radioChange() {
        this.calendar = []
        this.getData()
      },
      calendarChange() {
        if (this.calendar) {
          this.radio = 'calendar'
        } else {
          this.radio = 'yesterday'
        }
        this.getData()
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
    span:nth-child(1) {
      display: flex;
      align-items: center;
    }
    img {
      width: 30px;
      height: 30px;
      margin-right: 10px;
    }
  }
  .select {
    display: flex;
    align-items: center;
    span {
      font-size: 14px;
      font-weight: 400;
      color: #2a2a2a;
      line-height: 20px;
      margin-right: 10px;
    }
  }
  .percentage {
    text-align: center;
    font-size: 80px;
    margin-top: 100px;
    color: #23b899;
  }
</style>
<style></style>
