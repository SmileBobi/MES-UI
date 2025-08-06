<template>
  <div style="display: inline; margin-left: 10px">
    <el-button v-if="isReview" @click="reviewHandle('10')">审核</el-button>
    <el-button v-if="isAgainstReview" @click="reviewHandle('20')">
      反审核
    </el-button>
    <el-button v-if="isOrderClose" @click="reviewHandle('70')">
      手动结案
    </el-button>
    <el-button v-if="isDelete" @click="reviewHandle('30')">删除</el-button>
    <el-button v-if="isEditPassword" @click="reviewHandle('60')">
      重置密码
    </el-button>
    <el-dialog
      title="处理结果"
      :visible.sync="batchDialogVisible"
      @close="batchResultClose"
      width="40%"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <p>
        总数：{{ batchData.total }},成功：{{ batchData.successCount }},失败：{{
          batchData.failCount
        }}
      </p>
      <custom-table
        :columns="batchTableColumns"
        :data="batchData.resultInfo"
        :serial-number="true"
        toolbar
      />
      <span slot="footer" class="dialog-footer">
        <el-button @click="batchDialogVisible = false">确定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  export default {
    name: 'BatchHandler',
    props: {
      identifying: { type: String, required: true },
      selectedData: { type: Array, required: true },
      batchHandleFun: { type: Function, required: true },
      isReview: { type: Boolean, default: false },
      isAgainstReview: { type: Boolean, default: true },
      isDelete: { type: Boolean, default: false },
      isOrderClose: { type: Boolean, default: false },
      isEditPassword: { type: Boolean, default: false }
    },
    data() {
      return {
        batchDialogVisible: false,
        batchData: {
          total: 0,
          failCount: 0,
          successCount: 0,
          resultInfo: []
        },
        batchTableColumns: [
          { label: '单据编号', prop: 'serialNumber', width: 120 },
          { label: '单据状态', prop: 'result', width: 120 },
          { label: '信息', prop: 'message' }
        ]
      }
    },
    watch: {
      identifying(val) {
        this.$props.selectedData = val
      }
    },
    methods: {
      batchResultClose() {
        this.$emit('curdQuery')
        this.batchData = {
          total: 0,
          failCount: 0,
          successCount: 0,
          resultInfo: []
        }
      },
      reviewHandle(type) {
        let list = this.selectedData.map((item) => {
          console.log(item[this.identifying])
          return item[this.identifying]
        })
        if (list && list.length < 1) {
          this.$message.error('请选择数据！')
          return
        }
        this.batchHandleFun({
          operationType: type,
          identifyingList: list
        }).then((res) => {
          this.batchDialogVisible = true
          this.batchData = res.data
        })
      }
    }
  }
</script>

<style scoped></style>
