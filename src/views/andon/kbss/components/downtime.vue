<template>
  <div>
    <div class="title">
      <span>
        <img src="@/assets/kbss/titleImg.png" alt="" />
        <span>设备宕机次数统计</span>
      </span>
      <span></span>
    </div>
    <div class="select">
      <span>机种名称</span>
      <el-select
        v-model="machineTypeId"
        placeholder="请选择"
        style="width: 155px"
        @change="radioChange()"
      >
        <el-option
          v-for="item in options"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        ></el-option>
      </el-select>
    </div>
    <div class="select" style="padding-top: 10px">
      <span>设备名称</span>
      <el-select
        v-model="equipmentId"
        placeholder="请选择"
        style="width: 155px"
        @change="radioChange()"
      >
        <el-option
          v-for="item in equipmentOptions"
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
    <div class="frequency">
      {{ frequency }}
      <span>次</span>
    </div>
  </div>
</template>
<script>
  import { downTimeQuery, equipmentQueryAll } from '@/api/andon/kbss'
  import { allMachineType } from '@/api/machineType'
  export default {
    data() {
      return {
        radio: 'yesterday',
        machineTypeId: '',
        equipmentId: '',
        calendar: [],
        options: [],
        equipmentOptions: [],
        frequency: 0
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
          equipmentQueryAll().then((obj) => {
            this.equipmentOptions = obj.data.map((item) => {
              return {
                label: item.name,
                value: item.equipmentId
              }
            })
            if (this.options.length > 0) {
              this.machineTypeId = this.options[0].value
            }
            if (this.equipmentOptions.length > 0) {
              this.equipmentId = this.equipmentOptions[0].value
            }
            this.getData()
          })
        })
      },
      getData() {
        let data = {
          machineTypeId: this.machineTypeId,
          equipmentId: this.equipmentId,
          timeQueryType: this.radio
        }
        if (this.calendar && this.calendar.length > 0) {
          data.startTime = this.calendar[0]
          data.endTime = this.calendar[1]
        }
        downTimeQuery(data).then((res) => {
          console.log(res)
          this.frequency = res.data
        })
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
  .frequency {
    text-align: center;
    font-size: 80px;
    margin-top: 50px;
    color: #e95959;
    span {
      font-size: 24px;
      color: #2a2a2a;
    }
  }
</style>
<style></style>
