<template>
  <div>
    <curd-page
      :table-columns="tableColumns"
      :query-function="pageQueryFunction"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :del-function="delRow"
    >
      <template #more-actions>
        <el-button @click="edit('add')">新增打印</el-button>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery, del } from '@/api/tcoRetrospect/labelPrint/labelPrint'

  export default {
    name: 'LabelPrint',
    data() {
      return {
        materialCodeList: [],
        pageQueryFunction: pageQuery,
        queryFormData: {
          batchCode: '',
          materialCode: '',
          createNickname: '',
          createTimeInterval: []
        },
        tableColumns: [
          { label: '序号', type: 'index', width: '50' },
          { label: '厂内批次编码', prop: 'batchCode' },
          { label: '料号', prop: 'materialCode' },
          { label: '线别', prop: 'lineType' },
          { label: '班次', prop: 'classes' },
          { label: '本箱数量', prop: 'count' },
          { label: '全检', prop: 'fullInspection' },
          { label: '目检', prop: 'visualInspection' },
          { label: 'GNG', prop: 'gng' },
          { label: '日期', prop: 'addTime' },
          { label: '打印时间', prop: 'createTime' },
          { label: '打印人', prop: 'createUser' }
        ]
      }
    },
    computed: {
      queryFormConfig() {
        return [
          { itemType: 'input', prop: 'batchCode', placeholder: '厂内批次编码' },
          { itemType: 'input', prop: 'materialCode', placeholder: '料号' },
          { itemType: 'input', prop: 'createNickname', placeholder: '打印人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '打印开始时间',
            endPlaceholder: '打印结束时间'
          }
        ]
      }
    },
    mounted() {
      //this.initSelect()
    },
    methods: {
      curdQuery() {
        this.$refs.pageRef.query(this.queryFormData)
      },
      edit(operation, batchCode = '') {
        let queryParam = {
          operation: operation
        }
        if (operation === 'update') {
          queryParam.batchCode = batchCode
        }
        let location = { name: 'LabelPrintEdit', query: queryParam }
        this.$router.push(location)
      },
      delRow(data) {
        let param = {
          batchCode: data.batchCode
        }
        return del(param)
      }
    }
  }
</script>

<style scoped></style>
