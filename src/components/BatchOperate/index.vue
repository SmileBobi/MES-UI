<template>
  <div>
    <el-button style="margin-left: 10px" @click="handle">{{ operation }}</el-button>
    <el-dialog :visible.sync="visible"
               title="处理结果">
      <custom-table :columns="tableColumns"
                    toolbar
                    :data="responseList">
        <template #title>
          单据执行成功：成功 {{successTotal}}   失败 {{failTotal}}
        </template>
      </custom-table>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: "BatchOperate",
  props: {
    operation: String,
    operationFunction: Function,
    paramList: Array,
    identifyKey: String
  },
  data() {
    let self = this
    return {
      responseList: [],
      total: 0,
      successTotal: 0,
      failTotal: 0,
      timer: undefined,
      visible: false,
      tableColumns: [
        {label: '序号', type: 'index'},
        {label: '操作', prop: 'operation', formatter: (row) => self.operation + ": " + row.identify},
        {label: '状态', prop: 'result'},
        {label: '信息', prop: 'message'}
      ],
    }
  },
  methods: {
    handle() {
      if (!this.paramList || this.paramList.length === 0) {
        return
      }
      // 初始化数据
      this.responseList = []
      this.total = 0
      this.successTotal = 0
      this.failTotal = 0

      this.total = this.paramList.length
      for (let param of this.paramList) {
        this.operationFunction(param)
          .then(res => {
            console.log('res', res)
            this.successTotal++
            this.responseList.push({
              identify: param[this.identifyKey],
              result: '成功',
              message: ''
            })
          })
          .catch(err => {
            console.log('err', err)
            this.failTotal++
            this.responseList.push({
              identify: param[this.identifyKey],
              result: '失败',
              message: err.message
            })
          })
      }
      this.timer = setInterval(this.handleResult, 20)
    },
    handleResult() {
      if (this.total !== this.successTotal + this.failTotal) {
        return
      }
      // 展示结果
      console.log('handleResult executing')
      clearInterval(this.timer)
      this.visible = true
      this.$emit('operation-complete')
    }
  },
  beforeDestroy() {
    if (this.timer) {
      clearInterval(this.timer)
    }
  }
}
</script>

<style scoped>

</style>
