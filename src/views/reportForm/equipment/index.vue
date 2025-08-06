<!-- 设备良率报表 -->
<template>
  <div>
    <curd-page
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :query-form-rules="queryFormRules"
      :table-columns="tableColumns"
      :headerAction="false"
      :show-operation="false"
      :checkbox="false"
      ref="curdPage"
      :tableTitle="tableTitle"
      export-identifier="equipmentCensusExport"
      export-file-name="设备良率统计报表"
    ></curd-page>
  </div>
</template>

<script>
  import { queryExcellentRate } from '@/api/equipment'

  export default {
    name: 'ExcellentRate',
    data() {
      return {
        tableTitle: '数据列表',
        pageQueryFunction: queryExcellentRate,
        queryFormData: {
          equipmentId: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            span: 2
          },
          { itemType: 'input', prop: 'equipmentId', placeholder: '设备编号' }
        ],
        tableColumns: [
          { label: '设备编号', prop: 'equipmentId' },
          { label: '设备名称', prop: 'name' },
          { label: '归属产线', prop: 'productionLineName' },
          { label: '良率（%）', prop: 'excellentRate' }
        ]
      }
    },
    computed: {
      queryFormRules() {
        return {
          equipmentId: [
            { required: true, message: '设备编号不能为空', trigger: 'blur' }
          ],
          createTimeInterval: [
            { required: true, message: '报工时间不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let dateBegin = new Date(value[0])
                let dateEnd = new Date(value[1])
                var dateDiff = dateEnd.getTime() - dateBegin.getTime() //时间差的毫秒数
                var dayDiff = Math.floor(dateDiff / (24 * 3600 * 1000)) //计算出相差天数
                if (dayDiff > 93) {
                  callback(new Error('最长取数时间3个月！'))
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ]
        }
      }
    },
    methods: {}
  }
</script>

<style scoped></style>
