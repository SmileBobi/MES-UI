<template>
  <div>
    <curd-page :table-columns="tableColumns"
               query-form-label-width="100px"
               :details-form-config="detailFormConfig"
               dialog-width="90%"
               curd-form-label-width="150px"
               :query-function="pageQuery"
               :query-form-config="queryFormConfig"
               :query-form-data="queryFormData"
               :details-form-slots="detailFormSlots"
    >
      <template slot="slot-api-result" slot-scope="scope">
        <span>{{ transResult(scope.form.result) }}</span>
      </template>
      <template slot="slot-request-data" slot-scope="scope">
        <json-viewer
          :value="transJson(scope.form.requestData)"
          copyable
          expanded
          preview-mode
        />
      </template>
      <template slot="slot-response-data" slot-scope="scope">
        <json-viewer
          :value="transJson(scope.form.responseData)"
          copyable
        />
      </template>
      <template slot="slot-user-info" slot-scope="scope">
        <json-viewer
          :value="transJson(scope.form.userInfo)"
          copyable
        />
      </template>
      <template slot="slot-error-stack" slot-scope="scope">
        <div v-html="transStack(scope.form.errorStack)" style="white-space: pre-line"></div>
      </template>
      <template slot="slot-error-message" slot-scope="scope">
        <div v-html="transStack(scope.form.errorMessage)" style="white-space: pre-line"></div>
      </template>
    </curd-page>
  </div>
</template>

<script>
import {pageQuery} from "@/api/log"
import JsonViewer from 'vue-json-viewer'

export default {
  components: {JsonViewer},
  name: "index",
  data() {
    return {
      pageQuery: pageQuery,
      queryFormData: {
        api: '',
        requestData: '',
        responseData: '',
        result: '',
        user: '',
        startTimeInterval: []
      },
      queryFormConfig: [
        {itemType: 'input', prop: 'api', label: 'API', placeholder: '请求链接、请求方法、请求接口关键字'},
        {itemType: 'input', prop: 'requestData', label: '入参', placeholder: '入参关键字'},
        {itemType: 'input', prop: 'responseData', label: '返参', placeholder: '返参关键字'},
        {itemType: 'select', prop: 'result', label: '请求结果', enum: 'API_RESULT'},
        {itemType: 'input', prop: 'user', label: '用户', placeholder: '用户ID、昵称关键字'},
        {itemType: 'datePicker', prop: 'startTimeInterval', label: '时间区间', type: 'datetimerange', valueFormat: 'yyyy-MM-dd HH:mm:ss'}
      ],
      tableColumns: [
        {label: '日志类型', prop: 'logType', enumType: 'LOG_TYPE', width: '80px'},
        {label: '请求链接', prop: 'requestUrl'},
        {label: '执行方法名', prop: 'methodName', width: '120px'},
        {label: '开始时间', prop: 'startTime'},
        {label: '结束时间', prop: 'endTime'},
        {label: '耗时', prop: 'costMillis', width: '60px'},
        {label: '结果', prop: 'result', enumType: 'API_RESULT', width: '60px'},
        {
          label: '结果描述', prop: 'result', formatter: (row) => {
            if (row.errorMessage && row.errorMessage !== 'null' && row.errorMessage !== '') {
              return row.errorMessage
            } else {
              let responseData = JSON.parse(row.responseData);
              return responseData.message
            }
          }
        },
        {label: '用户名', prop: 'username', width: '80px'},
      ],
      detailFormConfig: [
        {itemType: 'text', prop: 'logName', label: '日志类型'},
        {itemType: 'text', prop: 'requestUrl', label: '请求链接'},
        {itemType: 'text', prop: 'className', label: '执行类名'},
        {itemType: 'text', prop: 'methodName', label: '执行方法名'},
        {itemType: 'input', prop: 'result', label: '结果', hasSlot: true},
        {itemType: 'text', prop: 'requestData', label: '请求参数', hasSlot: true},
        {itemType: 'text', prop: 'responseData', label: '返回参数', hasSlot: true},
        {itemType: 'text', prop: 'errorMessage', label: '异常描述', hasSlot: true},
        {itemType: 'text', prop: 'errorStack', label: '异常堆栈信息', hasSlot: true},
        {itemType: 'text', prop: 'ip', label: '客户端IP'},
        {itemType: 'text', prop: 'startTime', label: '开始时间'},
        {itemType: 'text', prop: 'endTime', label: '结束时间'},
        {itemType: 'text', prop: 'costMillis', label: '耗时'},
        {itemType: 'text', prop: 'userId', label: '用户ID'},
        {itemType: 'text', prop: 'username', label: '用户名'},
        {itemType: 'text', prop: 'userInfo', label: '用户信息', hasSlot: true},
      ],
      detailFormSlots: [
        {slotName: 'result', curdSlotName: 'slot-api-result'},
        {slotName: 'requestData', curdSlotName: 'slot-request-data'},
        {slotName: 'responseData', curdSlotName: 'slot-response-data'},
        {slotName: 'userInfo', curdSlotName: 'slot-user-info'},
        {slotName: 'errorMessage', curdSlotName: 'slot-error-message'},
        {slotName: 'errorStack', curdSlotName: 'slot-error-stack'},
      ]
    }
  },
  methods: {
    transResult(result) {
      return this.$enum.getDescByValue('API_RESULT', result)
    },
    transJson(value) {
      if (value) {
        return JSON.parse(value)
      } else {
        return ''
      }
    },
    transStack(value) {
      console.log('value', value)
      if (value) {
        value = value.replace(/\\r\\n/g, '<br/>')
        console.log('value', value)
        return value
      } else {
        return ''
      }
    }
  }
}
</script>

<style scoped>

</style>
