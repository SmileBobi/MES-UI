<template>
  <div class="common-container">
    <div class="laser_title">
      <h2>基础信息</h2>
    </div>
    <custom-form
      ref="weldForm"
      label-width="100px"
      :form-config="basicsFormData"
      :rules="weldRules"
      :model="basicsData"
      :header="true"
      label-position="right"
      footer-align="center"
    >
      <template #footer>
        <div></div>
      </template>
    </custom-form>
    <div class="laser_title">
      <h2>试卷配置</h2>
    </div>
    <el-form :model="configureDatas" ref="configureDatas" :inline="true">
      <div
        v-for="(item, index) in configureDatas.arr"
        :key="item.index"
        style="width: 100%; display: flex; margin: 0 30px"
      >
        <el-form-item
          :prop="'arr[' + index + '].questionType'"
          label="题型"
          :rules="configureRules.questionType"
        >
          <filter-select
            v-model="item.questionType"
            :options="questionTypeList"
            option-label="label"
            option-value="value"
            @change="machineTypeNameChange(item, index)"
          ></filter-select>
        </el-form-item>
        <el-form-item
          :prop="'arr[' + index + '].machineTypeName'"
          label="机种"
          :rules="configureRules.machineTypeName"
        >
          <filter-select
            v-model="item.machineTypeName"
            :options="equipmentList"
            option-label="label"
            option-value="value"
            @change="machineTypeNameChange(item, index)"
          ></filter-select>
        </el-form-item>
        <el-form-item
          :prop="'arr[' + index + '].scopeId'"
          label="考察范围"
          :rules="configureRules.scopeId"
        >
          <filter-select
            v-model="item.scopeId"
            :options="skillRangeList"
            option-label="scopeName"
            option-value="scopeId"
            @change="itemChange(index)"
          ></filter-select>
        </el-form-item>
        <el-form-item
          :prop="'arr[' + index + '].questionCount'"
          label="题数"
          :rules="configureRules.questionCount"
        >
          <el-input
            @input="questionCountChange(index)"
            v-model.number="item.questionCount"
            style="width: 70%"
            @keyup.native="handleKeyup"
            placeholder="题数"
          ></el-input>
          /{{ item.questionAllCount }}题
        </el-form-item>
        <el-form-item
          :prop="'arr[' + index + '].questionScore'"
          label="分值"
          :rules="configureRules.questionScore"
        >
          <el-input
            placeholder="分数"
            @change="questionScoreChange()"
            v-model.number="item.questionScore"
          ></el-input>
        </el-form-item>
        <el-form-item>合计{{ item.questionAllScore }}分</el-form-item>
        <el-form-item style="width: 15%; margin-top: auto">
          <el-button
            icon="el-icon-minus"
            circle
            @click.prevent="removeDomain(item)"
            v-show="configureDatas.arr.length > 1"
          ></el-button>
          <el-button
            icon="el-icon-plus"
            circle
            @click="addDomain"
            v-show="configureDatas.arr.length - 1 == index"
          ></el-button>
        </el-form-item>
      </div>
    </el-form>
    <div style="display: flex; justify-content: center">
      <h2 style="padding-right: 20px">共{{ totalCount }}题</h2>
      <h2>共计{{ totalScore }}分</h2>
    </div>
    <div style="width: 100%; text-align: center">
      <el-button @click="onAdd">提交</el-button>
      <el-button @click="back">返回</el-button>
    </div>
  </div>
</template>
<script>
  import {
    countByType,
    listAllByMachineTypeName
  } from '@/api/skillExam/skillRange'
  import { edit, add } from '@/api/testPaperList/list'
  import FilterSelect from '@/components/FilterSelect'
  import { listAvailable } from '@/api/machineType'
  import { mapGetters } from 'vuex'
  export default {
    components: { FilterSelect },
    computed: {
      ...mapGetters({
        token: 'user/accessToken',
        username: 'user/username'
      }),
      basicsFormData() {
        return [
          {
            label: '问卷编码',
            itemType: 'input',
            prop: 'paperId',
            disabled: true
          },
          {
            label: '问卷名称',
            itemType: 'input',
            prop: 'paperName'
          },
          {
            label: '答题时间',
            itemType: 'input',
            prop: 'examDuration',
            placeholder: '分钟'
          }
        ]
      }
    },

    data() {
      return {
        equipmentList: [],
        configureIndex: undefined,
        totalScore: 0,
        totalCount: 0,
        basicsData: {
          paperId: '',
          paperName: '',
          examDuration: ''
        },
        questionTypeList: [
          {
            label: '图片题',
            value: '1'
          },
          {
            label: '选择题',
            value: '2'
          },
          {
            label: '判断题',
            value: '3'
          }
        ],
        skillRangeList: [],
        measurementDataName: '',
        weldRules: {
          paperName: [
            { required: true, message: '试卷名称不能为空', trigger: 'change' }
          ],
          examDuration: [
            { required: true, message: '答题时间不能为空', trigger: 'change' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value)) {
                  callback(new Error('答题时间为整数，不可输入非数字'))
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ]
        },
        inspectItemList: [],
        configureDatas: {
          arr: [
            {
              questionCount: '',
              questionScore: '',
              questionType: '',
              scopeId: '',
              machineTypeName: '',
              questionAllCount: 0,
              questionAllScore: 0
            }
          ]
        },
        configureRules: {
          questionType: [
            { required: true, message: '题型不能为空', trigger: 'change' }
          ],
          scopeId: [
            { required: true, message: '考察范围不能为空', trigger: 'change' }
          ],
          machineTypeName: [
            { required: true, message: '机种不能为空', trigger: 'change' }
          ],
          questionCount: [
            { required: true, message: '题数不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value)) {
                  callback(new Error('提数为整数，不可输入非数字'))
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ],
          questionScore: [
            { required: true, message: '分值不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value)) {
                  callback(new Error('分值为整数，不可输入非数字'))
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ]
        },
        operationFum: this.$route.query.type === 'edit' ? edit : add
      }
    },
    created() {
      if (this.$route.query.type === 'edit') {
        let routerData = JSON.parse(this.$route.query.data)
        this.init(routerData)
      }

      this.allEquipmentList()
    },
    methods: {
      handleKeyup(event) {
        // 允许输入数字、Backspace、Delete、左右箭头键
        if (!/[\d]|Backspace|Delete|ArrowLeft|ArrowRight/.test(event.key)) {
          event.preventDefault()
        }
      },
      allEquipmentList() {
        listAvailable().then((data) => {
          this.equipmentList = data.data.map((item) => {
            return {
              label: item.name,
              value: item.name
            }
          })
        })
      },
      init(data) {
        this.basicsData.paperId = data.paperId
        this.basicsData.paperName = data.paperName
        this.basicsData.examDuration = data.examDuration
        this.configureDatas.arr = JSON.parse(data.paperConfig)
        console.log(JSON.parse(data.paperConfig))
        this.questionScoreChange()
        this.questionCountChange()
      },

      // initExamListAll() {
      //   listAll().then((res) => {
      //     this.skillRangeList = res.data
      //   })
      // },
      machineTypeNameChange(item, i) {
        this.configureDatas.arr[i].scopeId = ''
        if (
          this.configureDatas.arr[i].questionType &&
          this.configureDatas.arr[i].machineTypeName
        ) {
          let data = {
            machineTypeName: this.configureDatas.arr[i].machineTypeName
          }
          listAllByMachineTypeName(data).then((res) => {
            this.skillRangeList = res.data
          })
        }
      },
      itemChange(i) {
        if (
          this.configureDatas.arr[i].questionType &&
          this.configureDatas.arr[i].scopeId &&
          this.configureDatas.arr[i].machineTypeName
        ) {
          let data = {
            questionType: this.configureDatas.arr[i].questionType,
            scopeId: this.configureDatas.arr[i].scopeId,
            machineTypeName: this.configureDatas.arr[i].machineTypeName
          }
          countByType(data).then((res) => {
            console.log(res)
            this.configureDatas.arr[i].questionAllCount = res.data
          })
        }
      },
      questionCountChange(i) {
        this.configureIndex = i
        this.totalCount = 0
        this.totalScore = 0
        for (let i = 0; i < this.configureDatas.arr.length; i++) {
          this.configureDatas.arr[i].questionAllScore =
            Number(this.configureDatas.arr[i].questionScore) *
            Number(this.configureDatas.arr[i].questionCount)
          this.totalCount += Number(this.configureDatas.arr[i].questionCount)
          this.totalScore += Number(this.configureDatas.arr[i].questionAllScore)
        }
      },
      questionScoreChange() {
        this.totalScore = 0
        for (let i = 0; i < this.configureDatas.arr.length; i++) {
          this.configureDatas.arr[i].questionAllScore =
            Number(this.configureDatas.arr[i].questionScore) *
            Number(this.configureDatas.arr[i].questionCount)
          this.totalScore += Number(this.configureDatas.arr[i].questionAllScore)
        }
      },
      removeDomain(item) {
        let index = this.configureDatas.arr.indexOf(item)
        if (index !== -1) {
          this.configureDatas.arr.splice(index, 1)
        }
      },
      addDomain() {
        this.configureDatas.arr.push({
          questionCount: '',
          questionScore: '',
          questionType: '',
          scopeId: '',
          questionAllCount: 0,
          questionAllScore: 0
        })
      },
      areObjectsEqual(obj1, obj2, obj3, obj4) {
        // 将对象转换为 JSON 字符串进行比较
        return (
          JSON.stringify(obj1) === JSON.stringify(obj2) &&
          JSON.stringify(obj3) === JSON.stringify(obj4)
        )
      },
      sumSameObjects(arr, keyToSum) {
        // 初始化结果对象
        const result = []

        // 遍历数组中的每个对象
        for (let i = 0; i < arr.length; i++) {
          let keyToSumValue = arr[i]
          console.log(keyToSumValue[keyToSum])
          let questionType = arr[i].questionType
          let scopeId = arr[i].scopeId
          let machineTypeName = arr[i].machineTypeName
          let found = false

          // 检查当前对象是否已经存在于结果对象中
          for (let j = 0; j < result.length; j++) {
            if (
              this.areObjectsEqual(
                questionType,
                result[j].questionType,
                machineTypeName,
                result[j].machineTypeName,
                scopeId,
                result[j].scopeId
              )
            ) {
              // 如果存在，更新计数和指定属性的总和
              result[j].sum += keyToSumValue[keyToSum]
              found = true
              break
            }
          }

          if (!found) {
            // 如果不存在，将其添加到结果对象中
            result.push({
              questionType: questionType,
              scopeId: scopeId,
              machineTypeName: machineTypeName,
              sum: keyToSumValue[keyToSum],
              questionAllCount: keyToSumValue['questionAllCount']
            })
          }
        }

        // 返回结果对象
        return result
      },

      //提交
      onAdd() {
        this.$refs['configureDatas'].validate((valid) => {
          if (valid) {
            let questionsNum = this.sumSameObjects(
              this.configureDatas.arr,
              'questionCount'
            )
            console.log(questionsNum)

            for (let i = 0; i < questionsNum.length; i++) {
              if (questionsNum[i].sum > questionsNum[i].questionAllCount) {
                return this.$message.error('请输入正确题数')
              }
            }
            for (let i = 0; i < this.configureDatas.arr.length; i++) {
              if (
                this.configureDatas.arr[i].questionCount >
                this.configureDatas.arr[i].questionAllCount
              ) {
                return this.$message.error('请输入正确题数')
              }
            }
            let data = {
              examDuration: this.basicsData.examDuration,
              paperId: this.basicsData.paperId,
              paperName: this.basicsData.paperName,
              paperConfigurations: this.configureDatas.arr
            }
            this.operationFum(data).then(() => {
              this.$message.success('操作成功')
              this.back()
            })
          } else {
            return false
          }
        })
      },
      back() {
        // this.$router.go(-1); //返回上一层
        this.$router.push('testPaperList')
      }
    }
  }
</script>

<style scoped>
  .laser_title {
    margin-top: -15px;
  }
</style>
