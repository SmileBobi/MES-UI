<template>
  <div>
    <curd-page
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :add-form-config="addFormConfig"
      :add-form-data="addFormData"
      :add-form-rules="addFormRules"
      :add-function="addFunction"
      :del-function="delRow"
      @operationChange="operationChange"
      operation-width="150px"
      :add-form-slots="addFormSlots"
    >
      <template v-slot:inspectCode="scope">
        <filter-select
          v-model="addFormData.inspectCode"
          v-if="operation === 'add'"
          :options="inspectList"
          option-label="inspectName"
          option-value="inspectCode"
        ></filter-select>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery, add, del } from '@/api/qualityAssurance/inspectRule'
  import FilterSelect from '@/components/FilterSelect'
  import { allInspectItem } from '@/api/qualityAssurance/inspectItems'
  export default {
    components: { FilterSelect },
    data() {
      return {
        pageQueryFunction: pageQuery,
        addFunction: add,
        operation: '',
        inspectList: [],
        queryFormData: {
          norms: '',
          inspectName: '',
          createNickname: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'norms', placeholder: '检验规格' },
          { itemType: 'input', prop: 'inspectName', placeholder: '检验项' },
          {
            itemType: 'input',
            prop: 'createNickname',
            placeholder: '操作人'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ],
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '检验规格', prop: 'norms' },
          { label: '方法/仪器', prop: 'method' },
          { label: '所属检验项', prop: 'inspectName' },
          { label: '操作时间', prop: 'createTime' },
          { label: '操作人', prop: 'createUser' }
        ],
        addFormData: {
          inspectCode: '',
          method: '',
          norms: ''
        },
        addFormRules: {
          inspectCode: [
            { required: true, message: '检验项必填', trigger: 'blur' }
          ],
          method: [
            { required: true, message: '方法/仪器必填', trigger: 'blur' }
          ],
          norms: [{ required: true, message: '检验规格必填', trigger: 'blur' }]
        },
        addFormSlots: [
          {
            slotName: 'inspectCode',
            curdSlotName: 'inspectCode'
          }
        ]
      }
    },
    computed: {
      addFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'inspectCode',
            label: '检验项',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'method',
            label: '方法/仪器'
          },
          {
            itemType: 'input',
            prop: 'norms',
            label: '检验规格'
          }
        ]
      }
    },
    mounted() {
      this.initInspectList()
    },
    methods: {
      operationChange(operation) {
        this.operation = operation
      },
      initInspectList() {
        allInspectItem().then((res) => {
          this.inspectList = res.data
        })
      },
      delRow(data) {
        let param = {
          id: data.id
        }
        return del(param)
      }
    }
  }
</script>

<style>
  .messageBox .el-message-box__content {
    border-top: 1px solid #ebeef5;
    border-bottom: 1px solid #ebeef5;
    height: 50px;
  }
  .el-message-box__message p {
    line-height: 50px;
  }
  .messageBox .el-message-box__btns {
    padding: 20px 15px 0;
  }
</style>
