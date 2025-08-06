<template>
  <div>
    <curd-page
      ref="pageRef"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :add-form-config="addFormConfig"
      :add-form-data="addFormData"
      :add-form-rules="addFormRules"
      :add-function="addFunction"
      :update-form-config="updateFormConfig"
      :update-form-rules="updateFormRules"
      :update-function="editFunction"
      :details-form-config="detailsFormConfig"
      :header-action="false"
      :del-function="delRow"
      :checkbox="true"
      @onSelect="checkboxSelect"
      :update-btn-is-clickable="updateIsClick"
    >
      <template #more-actions>
        <batch-handler
          :batch-handle-fun="batchHandleFun"
          :selected-data="selected"
          :is-delete="true"
          :is-review="true"
          identifying="workshopId"
          @curdQuery="curdQuery"
        ></batch-handler>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery, add, edit, del, batchHandle } from '@/api/workshop'
  import { factoryQueryAll } from '@/api/factory/factory'

  export default {
    name: 'Workshop',
    data() {
      return {
        selected: [],
        factoryList: [],
        pageQueryFunction: pageQuery,
        addFunction: add,
        editFunction: edit,
        batchHandleFun: batchHandle,
        queryFormData: {
          workshopId: '',
          factoryId: '',
          name: '',
          status: '',
          createUser: '',
          createTimeInterval: []
        },
        tableColumns: [
          { label: '车间编号', prop: 'workshopId', width: 100 },
          { label: '车间名称', prop: 'name' },
          { label: '所属工厂', prop: 'factoryName' },
          {
            label: '审核状态',
            prop: 'status',
            enumType: 'REVIEW_STATUS',
            width: 100
          },
          { label: '创建时间', prop: 'createTime' },
          { label: '创建人', prop: 'createUserName' },
          { label: '修改人', prop: 'updateUserName' }
        ],
        addFormData: {
          name: '',
          factoryId: '',
          status: 1,
          remark: ''
        },
        addFormRules: {
          name: [
            { required: true, message: '车间名称不能为空', trigger: 'blur' },
            { max: 50, message: '车间名称长度不能超过50位', trigger: 'blur' }
          ],
          factoryId: [
            { required: true, message: '所属工厂不能为空', trigger: 'blur' }
          ],
          status: [
            { required: true, message: '单据状态不能为空', trigger: 'blur' }
          ]
        },
        updateFormRules: {
          name: [
            { required: true, message: '车间名称不能为空', trigger: 'blur' },
            { max: 50, message: '车间名称长度不能超过50位', trigger: 'blur' }
          ],
          workshopId: [
            { required: true, message: '车间编号不能为空', trigger: 'blur' }
          ],
          factoryId: [
            { required: true, message: '所属工厂不能为空', trigger: 'blur' }
          ],
          status: [
            { required: true, message: '单据状态不能为空', trigger: 'blur' }
          ]
        }
      }
    },
    computed: {
      addFormConfig() {
        return [
          { itemType: 'input', prop: 'name', label: '车间名称' },
          {
            itemType: 'select',
            prop: 'factoryId',
            label: '所属工厂',
            options: this.factoryList
          },
          {
            itemType: 'select',
            prop: 'status',
            label: '单据状态',
            enum: 'REVIEW_STATUS',
            disabled: true
          },
          { itemType: 'input', prop: 'remark', label: '备注' }
        ]
      },
      updateFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'workshopId',
            label: '车间编号',
            disabled: true
          },
          { itemType: 'input', prop: 'name', label: '车间名称' },
          {
            itemType: 'select',
            prop: 'factoryId',
            label: '所属工厂',
            options: this.factoryList
          },
          {
            itemType: 'select',
            prop: 'status',
            label: '单据状态',
            enum: 'REVIEW_STATUS',
            disabled: true
          },
          { itemType: 'input', prop: 'remark', label: '备注' }
        ]
      },
      detailsFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'workshopId',
            label: '车间编号',
            disabled: true
          },
          { itemType: 'input', prop: 'name', label: '车间名称' },
          {
            itemType: 'select',
            prop: 'factoryId',
            label: '所属工厂',
            options: this.factoryList
          },
          {
            itemType: 'select',
            prop: 'status',
            label: '单据状态',
            enum: 'REVIEW_STATUS',
            disabled: true
          },
          { itemType: 'input', prop: 'remark', label: '备注' }
        ]
      },
      queryFormConfig() {
        return [
          { itemType: 'input', prop: 'workshopId', placeholder: '单据编号' },
          { itemType: 'input', prop: 'name', placeholder: '车间名称' },
          {
            itemType: 'select',
            prop: 'status',
            placeholder: '单据状态',
            enum: 'REVIEW_STATUS'
          },
          {
            itemType: 'select',
            prop: 'factoryId',
            options: this.factoryList,
            placeholder: '工厂'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
          // {itemType: 'input', prop: 'createUser', placeholder: '创建人'},
        ]
      }
    },
    mounted() {
      this.initSelect()
    },
    methods: {
      updateIsClick: function (val) {
        let element = this.$enum.getEnumList('REVIEW_STATUS')
        return element && element[0].value === val.status
      },
      curdQuery() {
        this.$refs.pageRef.query(this.queryFormData)
      },
      checkboxSelect(data) {
        this.selected = data
      },
      delRow(data) {
        let param = {
          workshopId: data.workshopId
        }
        return del(param)
      },
      initSelect() {
        factoryQueryAll().then((data) => {
          this.factoryList = data.data.map((item) => {
            return {
              label: item.name,
              value: item.code
            }
          })
        })
      }
    }
  }
</script>

<style scoped></style>
