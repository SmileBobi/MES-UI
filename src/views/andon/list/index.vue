<template>
  <div>
    <curd-page
      ref="pageRef"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :header-action="false"
    >
      <template slot="signInDuration" slot-scope="row">
        {{ getTime(row.signInDuration) }}
      </template>
      <template slot="dealDuration" slot-scope="row">
        {{ getTime(row.dealDuration) }}
      </template>
      <template #more-operations="scope">
        <el-button @click="orderPlanClick(scope.row)">宕机记录</el-button>
      </template>
    </curd-page>
    <el-dialog
      title="宕机记录"
      :visible.sync="batchDialogVisible"
      width="40%"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <custom-table
        :columns="batchTableColumns"
        :data="batchData.resultInfo"
        toolbar
      />
      <span slot="footer" class="dialog-footer">
        <el-button @click="batchDialogVisible = false">确定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/andon/list'
  export default {
    name: 'Factory',
    data() {
      return {
        pageQueryFunction: pageQuery,
        queryFormData: {
          status: '',
          machineType: '',
          deviceId: '',
          alarmTimeInterval: '',
          signInPersonalNo: '',
          removePersonalNo: '',
          signInDurationFrom: '',
          dealDurationFrom: ''
        },
        queryFormConfig: [
          {
            itemType: 'select',
            prop: 'status',
            placeholder: '状态',
            enum: 'ANDON_STATUS'
          },
          { itemType: 'input', prop: 'machineType', placeholder: '机种' },
          { itemType: 'input', prop: 'deviceId', placeholder: '设备编码' },
          {
            itemType: 'datePicker',
            prop: 'alarmTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '发起开始时间',
            endPlaceholder: '结束时间'
          },

          {
            itemType: 'input',
            prop: 'signInPersonalNo',
            placeholder: '签到人'
          },
          {
            itemType: 'input',
            prop: 'removePersonalNo',
            placeholder: '解除人'
          },
          {
            itemType: 'input',
            prop: 'signInDurationFrom',
            placeholder: '签到时长'
          },
          {
            itemType: 'input',
            prop: 'dealDurationFrom',
            placeholder: '处理时长'
          }
        ],
        tableColumns: [
          { label: '安灯单据编码', prop: 'andonNo' },
          { label: '状态', prop: 'status', enumType: 'ANDON_STATUS' },
          { label: '机种', prop: 'machineType' },
          { label: '产线', prop: 'productLine' },
          { label: '设备编码', prop: 'deviceId' },
          { label: '发起时间', prop: 'alarmTime' },
          { label: '签到时间', prop: 'signInTime' },
          { label: '签到人', prop: 'signInPersonalName' },
          { label: '解除时间', prop: 'removeTime' },
          { label: '解除人', prop: 'removePersonalName' },
          { label: '签到时长', prop: 'signInDuration', hasSlot: true },
          { label: '处理时长', prop: 'dealDuration', hasSlot: true }
        ],
        batchDialogVisible: false,
        batchTableColumns: [
          { label: '宕机编码', prop: 'code' },
          { label: '宕机注释', prop: 'description' }
        ],
        batchData: {
          resultInfo: []
        }
      }
    },
    methods: {
      orderPlanClick(data) {
        this.batchDialogVisible = true
        setTimeout(() => {
          this.batchData.resultInfo = data.alarmResList
        })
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

<style scoped></style>
