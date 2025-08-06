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
          identifying="productionLineId"
          @curdQuery="curdQuery"
        ></batch-handler>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { allMachineType } from '@/api/machineType'
  import { pageQuery, add, edit, del, batchHandle } from '@/api/productionLine'

  export default {
    name: 'Workshop',
    data() {
      return {
        selected: [],
        machineTypeList: [],
        pageQueryFunction: pageQuery,
        addFunction: add,
        editFunction: edit,
        batchHandleFun: batchHandle,
        queryFormData: {
          productionLineId: '',
          machineTypeId: '',
          name: '',
          status: null,
          createUser: '',
          createTimeInterval: []
        },
        tableColumns: [
          { label: '单据编号', prop: 'productionLineId', width: 100 },
          { label: '产线名称', prop: 'name' },
          { label: '所属机种', prop: 'machineTypeName' },
          {
            label: '单据状态',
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
          machineTypeId: '',
          status: 1,
          remark: ''
        },
        addFormRules: {
          name: [
            { required: true, message: '生产线名称不能为空', trigger: 'blur' },
            { max: 50, message: '生产线长度不能超过50位', trigger: 'blur' }
          ],
          machineTypeId: [
            { required: true, message: '所属机种不能为空', trigger: 'blur' }
          ],
          status: [
            { required: true, message: '单据状态不能为空', trigger: 'blur' }
          ]
        },
        updateFormRules: {
          productionLinId: {
            required: true,
            message: '生产线编号不能为空',
            trigger: 'blur'
          },
          machineTypeId: {
            required: true,
            message: '机种编号不能为空',
            trigger: 'blur'
          },
          name: [
            { required: true, message: '机种名称不能为空', trigger: 'blur' },
            { max: 50, message: '机种名称长度不能超过50位', trigger: 'blur' }
          ],
          workshopId: [
            { required: true, message: '所属车间不能为空', trigger: 'blur' }
          ],
          status: [
            { required: true, message: '单据状态不能为空', trigger: 'blur' }
          ]
        }
      }
    },
    computed: {
      updateFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'productionLineId',
            label: '产线编号',
            disabled: true
          },
          { itemType: 'input', prop: 'name', label: '产线名称' },
          {
            itemType: 'select',
            prop: 'machineTypeId',
            label: '所属机种',
            options: this.machineTypeList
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
            prop: 'productionLineId',
            label: '产线编号',
            disabled: true
          },
          { itemType: 'input', prop: 'name', label: '产线名称' },
          {
            itemType: 'select',
            prop: 'machineTypeId',
            label: '所属机种',
            options: this.machineTypeList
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
      addFormConfig() {
        return [
          { itemType: 'input', prop: 'name', label: '产线名称' },
          {
            itemType: 'select',
            prop: 'machineTypeId',
            label: '所属机种',
            options: this.machineTypeList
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
          {
            itemType: 'input',
            prop: 'productionLineId',
            placeholder: '单据编号'
          },
          { itemType: 'input', prop: 'name', placeholder: '产线名称' },
          {
            itemType: 'select',
            prop: 'status',
            placeholder: '单据状态',
            enum: 'REVIEW_STATUS'
          },
          {
            itemType: 'select',
            prop: 'machineTypeId',
            options: this.machineTypeList,
            placeholder: '机种'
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
          productionLineId: data.productionLineId
        }
        return del(param)
      },
      initSelect() {
        allMachineType().then((data) => {
          this.machineTypeList = data.data.map((item) => {
            let disabled =
              item.status !== this.$enum.getEnumList('REVIEW_STATUS')[0].value
            return {
              label: item.name,
              value: item.machineTypeId,
              disabled
            }
          })
        })
      }
    }
  }
</script>

<style scoped></style>
