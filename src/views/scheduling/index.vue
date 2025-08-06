<template>
  <div class="monthPage">
    <div class="title">
      <div>
        <h2 style="margin-right: 20px">{{ year }}年{{ month }}月</h2>
        喷码排班
        <span class="color1"></span>
        生产排班
        <span class="color2"></span>
      </div>
      <p style="margin-right: 10px" class="butBox">
        <el-button @click="timeInput('1')">上一月</el-button>
        <el-button @click="timeInput('2')">本月</el-button>
        <el-button @click="timeInput('3')">下一月</el-button>
      </p>
    </div>
    <div class="calendar">
      <!-- 星期 -->
      <div class="weekBox">
        <div v-for="(item, index) in dayArr" :key="index" class="weekTit">
          {{ item.label }}
        </div>
      </div>

      <!-- 天数 -->
      <div class="itemBox" id="dateBox">
        <div
          v-for="(item, index) in dateArr"
          :key="index"
          :class="
            (selectDay === item.No) & item.show
              ? 'select dateItem hoverItem'
              : item.show
              ? 'dateItem hoverItem'
              : 'dateItem'
          "
        >
          <!-- 日历基本属性 -->
          <div
            class="oneLabel"
            :class="day == item.No ? ' active' : ''"
            v-show="item.show"
          >
            <div class="dateNo">{{ item.No }}</div>
          </div>
          <!-- 非本月日期 -->
          <div v-show="!item.show" class="oneLabel noData">
            <div class="dateNo">{{ item.No }}</div>
          </div>
          <!-- 白夜选择 -->
          <div class="selectBox" v-show="item.show">
            <div class="select">
              <el-checkbox-group
                v-if="item.markingArr"
                v-model="item.markingArr"
                @change="editScheduling(item, 'marking')"
              >
                <el-checkbox label="day" name="type">白</el-checkbox>
                <el-checkbox label="night" name="type">夜</el-checkbox>
              </el-checkbox-group>
            </div>
            <div class="select">
              <el-checkbox-group
                v-if="item.productArr"
                v-model="item.productArr"
                style="display: flex; width: 100%"
              >
                <p @click="onProductArr(item, 'day')" style="flex: 1">
                  <el-checkbox label="day" name="type" disabled>白</el-checkbox>
                </p>
                <p @click="onProductArr(item, 'night')" style="flex: 0.6">
                  <el-checkbox label="night" name="type" disabled>
                    夜
                  </el-checkbox>
                </p>
              </el-checkbox-group>
            </div>
          </div>
        </div>
      </div>
    </div>
    <el-dialog
      title="选择料号"
      :visible.sync="dialogVisible"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :show-close="false"
      width="50%"
    >
      <el-row style="margin-top: 20px">
        <el-col :span="3">
          <span style="height: 32px; line-height: 32px">料号</span>
        </el-col>
        <el-col :span="16">
          <filter-select
            v-model="material"
            :options="materialList"
            option-label="code"
            option-value="code"
            multiple
          ></filter-select>
        </el-col>
      </el-row>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="onSubmit">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import {
    initShifts,
    editMarking,
    editProduct,
    getMaterialCodes
  } from '@/api/scheduling'
  import { listAvailable } from '@/api/material/material'
  import FilterSelect from '@/components/FilterSelect'
  import dayjs from 'dayjs'
  export default {
    computed: {},
    components: { FilterSelect },
    data() {
      return {
        dialogVisible: false,
        materialList: [],
        material: [],
        year: '', // 年
        month: '', // 月
        day: '',
        lastDay: '',
        selectRow: '',
        dayArr: [
          { label: '星期日', value: 7 },
          { label: '星期一', value: 1 },
          { label: '星期二', value: 2 },
          { label: '星期三', value: 3 },
          { label: '星期四', value: 4 },
          { label: '星期五', value: 5 },
          { label: '星期六', value: 6 }
        ],
        dateArr: [], // 当前月份的天数
        selectDay: null
      }
    },
    mounted() {
      this.onMounted()
    },
    methods: {
      timeInput(type) {
        if (type === '3') {
          if (Number(this.month) === 12) {
            this.month = 1
            this.year = Number(this.year) + 1
          } else {
            this.month = Number(this.month) + 1
          }
          this.initCheck()
        }
        if (type === '2') {
          this.onMounted()
        }
        if (type === '1') {
          if (Number(this.month) === 1) {
            this.month = 12
            this.year = this.year - 1
          } else {
            this.month = Number(this.month) - 1
          }
          this.initCheck()
        }
      },
      onMounted() {
        let date = new Date()
        this.year = dayjs().year()
        this.month = dayjs().format('M')
        this.prevMonth = date.getMonth()
        this.initCheck()
      },
      initCheck() {
        let data = {
          month: this.month,
          year: this.year
        }
        initShifts(data).then((res) => {
          if (res.data.length > 0) {
            for (let i = 0; i < res.data.length; i++) {
              res.data[i].shiftInfo = JSON.parse(res.data[i].shiftInfo)
            }
          }
          console.log(res.data)

          this.initDate(res.data)
        })
      },
      initDate(data) {
        this.dateArr = []
        //当前月存store
        let firstDay = new Date(this.year, this.month - 1, 1).getDay() // 当月第一天星期几
        this.lastDay = new Date(this.year, this.prevMonth, 0).getDate() // 当月最后一天
        let prevLastDate = new Date(this.year, this.prevMonth, 0).getDate() // 上月的最后一天
        let monthNum = dayjs(this.year + '-' + this.month).daysInMonth() // 每月天数

        for (let i = 1; i < monthNum + 1; i++) {
          this.dateArr.push({
            No: i,
            show: true
          })
        }
        for (let i = 0; i < this.dateArr.length; i++) {
          if (data[i].shiftInfo.product || data[i].shiftInfo.marking) {
            this.dateArr[i].productArr = data[i].shiftInfo.product
            this.dateArr[i].markingArr = data[i].shiftInfo.marking
          } else {
            this.dateArr[i].productArr = []
            this.dateArr[i].markingArr = []
          }
        }
        // 遍历添加当前月份的每一天
        for (let i = 0; i < firstDay; i++) {
          this.dateArr.unshift({
            No: prevLastDate - i,
            show: false,
            markingArr: [],
            productArr: []
          }) //向前填充日期
        }
        let len = 8 - (this.dateArr.length % 7)
        for (let i = 1; i < len; i++) {
          this.dateArr.push({
            No: i,
            show: false,
            markingArr: [],
            productArr: []
          }) // 向后填充日期
        }
      },
      editScheduling(row, type) {
        let data = {
          shiftCategory: type,
          shiftTypes: [],
          shiftDate: this.year + '-' + this.month + '-' + row.No
        }
        if (type === 'marking') {
          data.shiftTypes = row.markingArr
        }

        editMarking(data).then((res) => {
          this.initCheck()
          this.$message.success('设置成功')
        })
      },
      onProductArr(row, type) {
        this.selectRow = row
        this.selectArr = type
        listAvailable().then((res) => {
          this.materialList = res.data
          this.dialogVisible = true
          this.getMaterialCode()
        })
      },
      getMaterialCode() {
        let data = {
          shiftDate: this.year + '-' + this.month + '-' + this.selectRow.No,
          shiftType: this.selectArr
        }
        this.material = []
        getMaterialCodes(data).then((res) => {
          this.material = res.data
        })
      },
      onSubmit() {
        let data = {
          shiftCategory: 'product',
          shiftType: this.selectArr,
          materialCodes: this.material,
          shiftDate: this.year + '-' + this.month + '-' + this.selectRow.No
        }

        editProduct(data).then((res) => {
          this.initCheck()
          this.$message.success('设置成功')
          this.material = []
          this.dialogVisible = false
        })
      }
    }
  }
</script>
<style lang="scss">
  .monthPage {
    .el-checkbox__input.is-disabled.is-checked .el-checkbox__inner {
      background-color: #4d8cf7 !important;
      border-color: #4d8cf7 !important;
      cursor: pointer;
    }
    .el-checkbox__input.is-disabled + span.el-checkbox__label,
    .el-checkbox__input.is-disabled .el-checkbox__inner {
      cursor: pointer !important;
    }
  }
</style>
<style scoped lang="scss">
  .monthPage {
    // position: relative;
    // display: flex;
    // align-items: center;
    // justify-content: center;
    // flex-direction: column;
    .title {
      width: 100%;
      background-color: #fff;
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      border-bottom: 1px solid #ccc;
      div {
        display: flex;
        align-items: center;
        justify-content: center;
        margin-left: 10px;
      }
      .color1 {
        display: block;
        width: 20px;
        height: 10px;
        background: #b856d1;
        margin-right: 20px;
        margin-left: 10px;
      }
      .color2 {
        display: block;
        width: 20px;
        height: 10px;
        background: #2fe4eb;
        margin-left: 10px;
      }
    }

    .calendar {
      width: 100%;
      height: 100%;
      background-color: #fff;
      // display: flex;
      // flex-wrap: wrap;
      .weekBox {
        height: 36px;
        display: flex;
        border-bottom: 1px solid #ccc; // flex-wrap: wrap;
        .weekTit {
          text-align: center;
          width: calc(100% / 5);
          padding-left: 10px;
          font-size: 14px;
          color: #606266;
          height: 36px;
          line-height: 36px;
          border-bottom: 1px solid #e4e7ed;
        }
      }

      .itemBox {
        height: 100%;
        display: flex;
        flex-wrap: wrap;
        padding-bottom: 30px;
        position: relative;
        background: #fff;
        .selectBox {
          .select {
            display: flex;
            height: 30px;
            align-items: center;
            padding: 0 10px;
          }
          .select:nth-child(1) {
            background: #b856d1;
            margin-bottom: 10px;
          }
          .select:nth-child(2) {
            background: #2fe4eb;
          }
        }
        .dateItem {
          background: #fff;
          width: calc(100% / 7);
          height: 130px;
          padding-left: 10px;
          color: #404040;
          font-size: 20px;
          box-sizing: border-box;
          border: 2px solid transparent;
          border-bottom: 2px solid #e4e7ed;
          padding: 9px;
          //position: relative;
          // cursor: pointer;
          display: flex;
          justify-content: space-between;
          flex-direction: column;
          .oneLabel {
            width: 100%;
            height: 24px;
            margin-bottom: 4px;
            .dayDesc {
              color: #888888;
              font-size: 12px;
              float: right;
              text-align: right;
            }
            .dateNo {
              font-size: 20px;
              color: #404040;
            }
          }
          .active {
            .dayDesc {
              color: #1890ff;
            }
            .dateNo {
              color: #1890ff;
            }
          }
          .noData {
            float: left;
            width: calc(100% + 18px);
            height: 150px;
            margin: -9px;
            background: #f6f8f9;
            padding: 9px;
            cursor: default;
          }
          .twoLabel {
            width: calc(100% - 18px);
            display: flex;
            justify-content: space-between;
            flex-wrap: wrap-reverse;
            align-content: flex-end;
            height: auto;
            .labelColor {
              width: 49%;
              height: 24px;
              line-height: 24px;
              padding: 0 7px;
              font-size: 12px;
              margin-bottom: 4px;
              border-radius: 2px;
              padding: 0 7px;
              display: flex;
              justify-content: space-between;
              color: #ffffff;
              position: relative;
              z-index: 10;
              cursor: pointer;
            }
          }
        }
        .hoverItem {
          &:hover {
            border: 2px solid #1890ff;
          }
        }
        .select {
          background-color: #1890ff;
          border-color: #1890ff;
          .oneLabel {
            .dayDesc {
              color: #fff;
            }
            .dateNo {
              color: #fff;
            }
          }
        }
        .bubbleBox {
          padding: 7px 17px;
          box-sizing: border-box;
          position: absolute;
          top: 0;
          left: 0;
          background: #fff;
          z-index: 22;
          border-radius: 3px;
          box-shadow: 0px 0px 6px 0px rgba(0, 0, 0, 0.34);
          p {
            width: 100%;
            height: 26px;
            line-height: 26px;
            cursor: pointer;
            &:hover {
              color: #1890ff;
            }
          }
          .spanleft {
            position: absolute;
            left: -10px;
            top: 10px;
            width: 0;
            height: 0;
            border: 5px solid transparent;
            border-right: 5px solid #fff;
            z-index: 2;
          }
          .spanRight {
            position: absolute;
            right: -10px;
            top: 10px;
            width: 0;
            height: 0;
            border: 5px solid transparent;
            border-left: 5px solid #fff;
            z-index: 2;
          }
        }
      }
    }
  }
</style>
