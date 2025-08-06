<template>
  <div class="common-container">
    <div class="laser_title">
      <h2>预警时间间隔</h2>
    </div>
    <custom-form
      ref="intervalForm"
      label-width="180px"
      :form-config="intervalFormData"
      :rules="intervalRules"
      :model="intervalData"
      :header="true"
      label-position="right"
      footer-align="center"
    >
      <template #footer>
        <div style="margin-top: 50px">
          <el-button @click="onSubmit">保存</el-button>
        </div>
      </template>
    </custom-form>
  </div>
</template>

<script>
  import { add, latestWarning } from '@/api/warning/interval'
  export default {
    computed: {
      intervalFormData() {
        return [
          {
            label: '预警时间间隔（分钟）',
            itemType: 'select',
            prop: 'warningTimeInterval',
            enum: 'WARNING_TIME'
          },
          {
            label: '预警数量下限（PCS）',
            itemType: 'input',
            prop: 'warningLowLimit'
          }
        ]
      }
    },
    data() {
      return {
        intervalData: {
          warningTimeInterval: '',
          warningLowLimit: ''
        },

        intervalRules: {
          warningTimeInterval: [
            {
              required: true,
              message: '预警时间间隔不能为空',
              trigger: 'change'
            }
          ],
          warningLowLimit: [
            {
              required: true,
              message: '预警数量下限不能为空',
              trigger: 'change'
            },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value <= 0 || value >= 100001) {
                  callback(new Error('预警数量下限为1-10W整数，不可输入非数字'))
                } else {
                  callback()
                }
              }
            }
          ]
        }
      }
    },
    mounted() {
      latestWarning().then((res) => {
        console.log(res)
        this.intervalData.warningTimeInterval = res.data.warningTimeInterval
        this.intervalData.warningLowLimit = res.data.warningLowLimit
      })
    },

    methods: {
      onSubmit() {
        if (!this.intervalData.warningTimeInterval) {
          return this.$message.error('预警时间间隔不能为空!')
        }
        if (!this.intervalData.warningLowLimit) {
          return this.$message.error('预警数量下限不能为空!')
        }
        let numReg = /^[0-9]*$/
        let numRe = new RegExp(numReg)
        let value = this.intervalData.warningLowLimit
        if (!numRe.test(value) || value <= 0 || value >= 100001) {
          return this.$message.error('预警数量下限为1-10W整数，不可输入非数字')
        } else {
          let data = this.intervalData
          add(data).then((res) => {
            this.$message.success('保存成功')
          })
        }
      }
      //开始
    }
  }
</script>

<style scoped>
  .laser_title {
    margin-top: -15px;
  }
</style>
