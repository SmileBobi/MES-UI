<template>
  <div class="curd-page-container common-container">
    <div class="title">
      <span></span>
      <h2>{{ queryData.paperName }}</h2>
      <span>倒计时:{{ examDuration }}</span>
    </div>

    <div v-if="imgList && imgList.length > 0">
      <p>一、图片类 {{ count + 1 + '/' + imgList.length }}</p>
      <div style="padding-left: 20px">
        <div v-for="(item, index) in imgList" :key="index">
          <div v-show="index == count">
            <el-image
              style="width: 200px; height: 200px"
              :src="item.questionContent"
              :preview-src-list="[item.questionContent]"
            ></el-image>

            <p>
              <el-radio-group
                :disabled="disabled"
                v-model="item.questionResult"
                @change="answerChange('result', item)"
              >
                <el-radio label="OK">OK</el-radio>
                <el-radio label="NG">NG</el-radio>
              </el-radio-group>
            </p>

            <p>
              <el-button @click="count > 0 ? count-- : ''">上一题</el-button>
              <el-button @click="count < imgList.length - 1 ? count++ : ''">
                下一题
              </el-button>
            </p>
          </div>
        </div>
      </div>
    </div>
    <div v-if="choiceList && choiceList.length > 0">
      <p>二、选择类 共{{ choiceList.length }}题</p>
      <div
        style="padding-left: 20px"
        v-for="(item, index) in choiceList"
        :key="index"
      >
        <p>
          {{ index + 1 + '.' + item.questionContent }}
          {{ item.isMultiple == '1' ? '(多选题)' : '(单选题)' }}
        </p>
        <p v-if="disabled">正确答案：{{ item.questionResult }}</p>
        <p>
          <el-checkbox-group
            :disabled="disabled"
            @change="answerChange('results', item)"
            v-model="item.questionResults"
            v-if="item.questionOption"
          >
            <el-checkbox
              v-for="answer in item.questionOption.split('||')"
              :max="item.isMultiple == '1' ? 4 : 1"
              :key="answer"
              :label="answer.charAt(0)"
            >
              {{ answer }}
            </el-checkbox>
          </el-checkbox-group>
        </p>
      </div>
    </div>
    <div v-if="judgeList && judgeList.length > 0">
      <p>三、判断类 共{{ judgeList.length }}题</p>
      <div
        v-for="(item, index) in judgeList"
        :key="index"
        style="padding-left: 20px"
      >
        <p>{{ index + 1 + '.' + item.questionContent }}</p>
        <p>
          <el-radio-group
            :disabled="disabled"
            v-model="item.questionResult"
            @change="answerChange('result', item)"
          >
            <el-radio label="对">对</el-radio>
            <el-radio label="错">错</el-radio>
          </el-radio-group>
        </p>
      </div>
    </div>
    <div style="text-align: center">
      <el-button
        v-if="this.$route.query.type === '1'"
        @click="submit"
        style="width: 200px"
        type="primary"
      >
        提交
      </el-button>
      <el-button @click="back" style="width: 200px" type="primary">
        返回
      </el-button>
    </div>
    <el-dialog
      title="提示"
      :visible.sync="dialogVisible"
      width="30%"
      :before-close="handleClose"
    >
      <p style="text-align: center">您的成绩为</p>
      <p style="text-align: center">
        <span style="font-size: 30px">{{ scoreData }}</span>
        分
      </p>
      <div slot="footer" class="dialog-footer">
        <el-button @click=";(dialogVisible = false), back()">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
  import { examPaperDetail } from '@/api/testPaperList/list'
  import {
    saveAnswer,
    submitPaper,
    startExam,
    getScore
  } from '@/api/testPaperList/person'
  import { viewPaper } from '@/api/testPaperList/score'
  import dayjs from 'dayjs'
  export default {
    data() {
      return {
        imgList: [],
        choiceList: [],
        judgeList: [],
        count: 0,
        queryData: {},
        examDuration: null,
        endTime: null,
        surplusTimer: '',
        dialogVisible: false,
        disabled: false,
        scoreData: 0
      }
    },
    mounted() {
      this.queryData = JSON.parse(this.$route.query.data)
      if (this.$route.query.type === '1') {
        this.disabled = false
        this.initExam()
      } else if (this.$route.query.type === '2') {
        this.initViewPaper()
        this.disabled = true
      } else {
        this.initPreview()
        this.disabled = true
      }
    },
    methods: {
      initPreview() {
        let data = {
          paperId: this.queryData.paperId
        }
        examPaperDetail(data).then((res) => {
          if (res.data.questionDetailMaps[1]) {
            for (let i = 0; i < res.data.questionDetailMaps[1].length; i++) {
              res.data.questionDetailMaps[1][i].questionResult = ''
            }
            this.imgList = res.data.questionDetailMaps[1]
          }
          if (res.data.questionDetailMaps[2]) {
            for (let i = 0; i < res.data.questionDetailMaps[2].length; i++) {
              res.data.questionDetailMaps[2][i].questionResults = []
            }
            this.choiceList = res.data.questionDetailMaps[2]
          }
          if (res.data.questionDetailMaps[3]) {
            for (let i = 0; i < res.data.questionDetailMaps[3].length; i++) {
              res.data.questionDetailMaps[3][i].questionResult = ''
            }
            this.judgeList = res.data.questionDetailMaps[3]
          }
          this.examDuration = this.formatTime(this.queryData.examDuration)
        })
      },
      formatTime(timeInMinutes) {
        let seconds = timeInMinutes * 60
        let time = {
          h: Math.floor(seconds / 3600),
          m: Math.floor((seconds % 3600) / 60),
          s: seconds % 60
        }
        return [
          time.h,
          time.m < 10 ? '0' + time.m : time.m,
          time.s < 10 ? '0' + time.s : time.s
        ].join(':')
      },
      initExam() {
        let data = {
          paperId: this.queryData.paperId,
          userId: this.queryData.userId
        }
        startExam(data).then((res) => {
          console.log(res.data)

          if (res.data.questionDetailMaps[1]) {
            for (let i = 0; i < res.data.questionDetailMaps[1].length; i++) {
              res.data.questionDetailMaps[1][i].questionResult =
                res.data.questionDetailMaps[1][i].answerContent
            }
            this.imgList = res.data.questionDetailMaps[1]
          }
          if (res.data.questionDetailMaps[2]) {
            for (let i = 0; i < res.data.questionDetailMaps[2].length; i++) {
              if (res.data.questionDetailMaps[2][i].answerContents) {
                res.data.questionDetailMaps[2][i].questionResults =
                  res.data.questionDetailMaps[2][i].answerContents
              } else {
                res.data.questionDetailMaps[2][i].questionResults = []
              }
            }
            this.choiceList = res.data.questionDetailMaps[2]
          }
          if (res.data.questionDetailMaps[3]) {
            for (let i = 0; i < res.data.questionDetailMaps[3].length; i++) {
              res.data.questionDetailMaps[3][i].questionResult = ''
            }
            this.judgeList = res.data.questionDetailMaps[3]
          }
          this.queryData.startTime = res.data.startTime
          this.examDuration = this.timerFun(res.data.startTime)
          this.endTime =
            res.data.startTime + this.queryData.examDuration * 60000

          this.surplusTimer = setInterval(this.updateCountdown, 1000)
        })
      },
      timerFun(date) {
        let nowDate = dayjs(dayjs().format('YYYY-M-DD HH:mm:ss'))
        let startTime = dayjs(date)
        let duration = nowDate.diff(startTime)
        let diff = dayjs.duration(duration)
        let alreadyTime = dayjs(
          '1970-01-01 ' +
            diff.hours() +
            ':' +
            diff.minutes() +
            ':' +
            diff.seconds(),
          'YYYY-MM-DD HH:mm:ss'
        )

        let totalTime = dayjs(
          '1970-01-01 ' + this.formatTime(this.queryData.examDuration),
          'YYYY-MM-DD HH:mm:ss'
        )
        let surplusTime = totalTime.diff(alreadyTime)
        let hours = dayjs.duration(surplusTime).hours()
        let minutes = dayjs.duration(surplusTime).minutes()
        let seconds = dayjs.duration(surplusTime).seconds()
        console.log('已用时间', alreadyTime)
        console.log('总时间', totalTime)
        console.log('剩余时间', hours + ':' + minutes + ':' + seconds)
        return [
          hours,
          minutes < 10 ? '0' + minutes : minutes,
          seconds < 10 ? '0' + seconds : seconds
        ].join(':')
      },
      updateCountdown() {
        let [hours, minutes, seconds] = this.timerFun(this.queryData.startTime)
          .split(':')
          .map(Number)
        let totalSeconds = hours * 3600 + minutes * 60 + seconds
        if (totalSeconds <= 0) {
          this.$message.error('考试时间已到,2秒后系统自动交卷！')
          this.disabled = true
          setTimeout(this.subFun, 2000)
          return
        }
        this.examDuration = [
          hours,
          minutes < 10 ? '0' + minutes : minutes,
          seconds < 10 ? '0' + seconds : seconds
        ].join(':')
        totalSeconds--
      },
      initViewPaper() {
        let data = {
          paperId: this.queryData.paperId,
          userId: this.queryData.userId
        }
        viewPaper(data).then((res) => {
          if (res.data.questionDetailMaps[1]) {
            for (let i = 0; i < res.data.questionDetailMaps[1].length; i++) {
              res.data.questionDetailMaps[1][i].questionResult =
                res.data.questionDetailMaps[1][i].answerContent
            }
            this.imgList = res.data.questionDetailMaps[1]
          }
          if (res.data.questionDetailMaps[2]) {
            for (let i = 0; i < res.data.questionDetailMaps[2].length; i++) {
              res.data.questionDetailMaps[2][i].questionResults =
                res.data.questionDetailMaps[2][i].answerContents
            }
            this.choiceList = res.data.questionDetailMaps[2]
          }
          if (res.data.questionDetailMaps[3]) {
            for (let i = 0; i < res.data.questionDetailMaps[3].length; i++) {
              res.data.questionDetailMaps[3][i].questionResult =
                res.data.questionDetailMaps[3][i].answerContent
            }
            this.judgeList = res.data.questionDetailMaps[3]
          }
          this.examDuration = '0:00:00'
        })
      },
      answerChange(type, item) {
        if (this.$route.query.type === '0' || this.$route.query.type === '2') {
          return
        }
        let data = {
          paperId: item.paperId,
          questionId: item.questionId,
          userId: this.queryData.userId
        }
        if (type === 'result') {
          data.questionResult = item.questionResult
          data.isSelect = '0'
        } else {
          data.questionResults = item.questionResults
          data.isSelect = '1'
        }
        saveAnswer(data)
          .then((res) => {})
          .catch(() => {
            this.disabled = true
            setTimeout(this.subFun(), 2000)
          })
      },
      submit() {
        this.$confirm('是否交卷？', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        }).then(() => {
          this.subFun()
        })
      },
      subFun() {
        let data = {
          paperId: this.queryData.paperId,
          questionId: this.queryData.questionId,
          userId: this.queryData.userId
        }
        submitPaper(data).then((res) => {
          clearInterval(this.surplusTimer)
          this.getScore()
        })
      },
      getScore() {
        let data = {
          paperId: this.queryData.paperId,
          userId: this.queryData.userId
        }
        getScore(data).then((res) => {
          this.dialogVisible = true
          this.scoreData = res.data
        })
      },
      handleClose() {},
      back() {
        if (this.$route.query.type === '1') {
          this.$router.push('testPaperPerson')
        } else if (this.$route.query.type === '2') {
          this.$router.push('score')
        } else {
          this.$router.push('testPaperList')
        }
      }
    },
    beforeDestroy() {
      if (this.surplusTimer) {
        clearInterval(this.surplusTimer)
      }
    }
  }
</script>
<style scoped lang="scss">
  .curd-page-container {
    .title {
      display: flex;
      align-items: center;
      span {
        flex: 1;
      }
      h2 {
        flex: 1;
        text-align: center;
      }
      span:nth-child(3) {
        text-align: right;
      }
    }
  }
</style>
