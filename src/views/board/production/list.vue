<template>
  <div>
    <curd-page
      :table-columns="tableColumns"
      :query-function="pageQueryFunction"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
    >
      <template #more-operations="scope">
        <el-button @click="edit('update', scope.row.kanbanId)">编辑</el-button>
        <el-button @click="toKanban(scope.row.kanbanId)">查看看板</el-button>
      </template>
      <template #more-actions>
        <el-button @click="edit('add')">新增</el-button>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/kanban'

  export default {
    name: 'ProductionBoardList',
    data() {
      return {
        pageQueryFunction: pageQuery,
        queryFormData: {
          createTimeInterval: [],
          createUserNickname: '',
          kanbanDate: '',
          machineTypeName: ''
        },
        queryFormConfig: [
          {
            itemType: 'datePicker',
            prop: 'kanbanDate',
            type: 'date',
            placeholder: '看板日期',
            valueFormat: 'yyyy-MM-dd'
          },
          {
            itemType: 'input',
            prop: 'machineTypeName',
            placeholder: '机种名称'
          },
          {
            itemType: 'input',
            prop: 'createUserNickname',
            placeholder: '创建人'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '创建开始时间',
            endPlaceholder: '创建结束时间'
          }
        ],
        tableColumns: [
          { label: '单据编码', prop: 'kanbanId' },
          { label: '机种', prop: 'machineTypeName' },
          { label: '看班日期', prop: 'kanbanDate' },
          { label: '统计开始时间', prop: 'statisticsStartTime' },
          { label: '统计结束时间', prop: 'statisticsEndTime' },
          { label: '创建时间', prop: 'createTime' },
          { label: '创建人', prop: 'createUserNickname' }
        ]
      }
    },
    methods: {
      edit(operation, kanbanId = '') {
        let queryParam = {
          operation: operation
        }
        if (operation === 'update') {
          queryParam.kanbanId = kanbanId
        }
        let location = { name: 'ProductionKanbanEdit', query: queryParam }
        this.$router.push(location)
      },
      toKanban(kanbanId) {
        this.$router.push({
          name: 'BoardProduction',
          query: { kanbanId: kanbanId }
        })
      }
    }
  }
</script>

<style scoped></style>
