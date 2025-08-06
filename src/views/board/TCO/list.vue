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
    name: 'TcoBoardList',
    data() {
      return {
        pageQueryFunction: pageQuery,
        queryFormData: {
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
            placeholder: '目标产量'
          },
          {
            itemType: 'input',
            prop: 'createUserNickname',
            placeholder: '班长'
          }
        ],
        tableColumns: [
          { label: '单号编码', prop: 'kanbanId' },
          { label: '看板日期', prop: 'machineTypeName' },
          { label: '机种名称', prop: 'kanbanDate' },
          { label: '白班目标产量', prop: 'statisticsStartTime' },
          { label: '夜班目标产量', prop: 'statisticsEndTime' },
          { label: '白班班长', prop: 'createTime' },
          { label: '夜班班长', prop: 'createUserNickname' },
          { label: '创建人', prop: 'createUserNickname' },
          { label: '创建时间', prop: 'createUserNickname' }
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
        let location = { name: 'TcoKanbanEdit', query: queryParam }
        this.$router.push(location)
      },
      toKanban(kanbanId) {
        this.$router.push({
          name: 'BoardTco',
          query: { kanbanId: kanbanId }
        })
      }
    }
  }
</script>

<style scoped></style>
