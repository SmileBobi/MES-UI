<template>
  <div>
    <curd-page
      ref="pageRef"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :curd-form-label-width="curdFormLabelWidth"
      :add-form-config="addFormConfig"
      :add-form-data="addFormData"
      :add-form-rules="addFormRules"
      :add-function="addFunction"
      :update-form-config="updateFormConfig"
      :update-form-rules="updateFormRules"
      :update-function="editFunction"
      :details-form-config="detailsFormConfig"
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
          identifying="equipmentId"
          @curdQuery="curdQuery"
        ></batch-handler>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery, add, edit, del, batchHandle } from '@/api/equipment'
  import { allProductionLine } from '@/api/productionLine'

  export default {
    name: 'UserList',
    data() {
      return {
        // editPwdDialog: false,
        curdFormLabelWidth: '120px',
        selected: [],
        productOption: [],
        pageQueryFunction: pageQuery,
        addFunction: add,
        editFunction: edit,
        batchHandleFun: batchHandle,
        queryFormData: {
          equipmentId: '',
          name: '',
          productionLineId: '',
          createUser: '',
          status: '',
          createTimeInterval: []
        },
        tableColumns: [
          { label: '设备编号', prop: 'equipmentId', width: 120 },
          { label: '设备名称', prop: 'name' },
          { label: '所属产线', prop: 'productionLineName' },
          {
            label: '单据状态',
            prop: 'status',
            enumType: 'REVIEW_STATUS',
            width: 120
          },
          { label: '良率预警下限', prop: 'lowerLimit' },
          { label: '创建时间', prop: 'createTime' },
          { label: '创建人', prop: 'createUserName' },
          { label: '修改人', prop: 'updateUserName' }
        ],
        addFormData: {
          equipmentId: '',
          name: '',
          productionLineId: '',
          remark: '',
          lowerLimit: null
        }
      }
    },
    computed: {
      queryFormConfig() {
        return [
          { itemType: 'input', prop: 'equipmentId', placeholder: '设备编号' },
          { itemType: 'input', prop: 'name', placeholder: '设备名称' },
          {
            itemType: 'select',
            prop: 'status',
            placeholder: '单据状态',
            enum: 'REVIEW_STATUS'
          },
          {
            itemType: 'select',
            prop: 'productionLineId',
            placeholder: '产线名称',
            options: this.productOption
          },
          // {itemType: 'input', prop: 'createUser', placeholder: '创建人'},
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ]
      },
      updateFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'equipmentId',
            label: '设备编号',
            disabled: true
          },
          { itemType: 'input', prop: 'name', label: '设备名称' },
          {
            itemType: 'select',
            prop: 'productionLineId',
            label: '所属产线',
            options: this.productOption
          },
          { itemType: 'input', prop: 'lowerLimit', label: '良率预警下限' },
          { itemType: 'input', prop: 'remark', label: '备注' }
        ]
      },
      detailsFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'equipmentId',
            label: '设备编号',
            disabled: true
          },
          { itemType: 'input', prop: 'name', label: '设备名称' },
          {
            itemType: 'select',
            prop: 'productionLineId',
            label: '所属产线',
            options: this.productOption
          },
          {
            itemType: 'input',
            prop: 'lowerLimit',
            label: '良率预警下限',
            disabled: true
          },
          { itemType: 'input', prop: 'remark', label: '备注' }
        ]
      },
      addFormConfig() {
        return [
          { itemType: 'input', prop: 'equipmentId', label: '设备编号' },
          { itemType: 'input', prop: 'name', label: '设备名称' },
          {
            itemType: 'select',
            prop: 'productionLineId',
            label: '所属产线',
            options: this.productOption
          },
          { itemType: 'input', prop: 'lowerLimit', label: '良率预警下限' },
          { itemType: 'input', prop: 'remark', label: '备注' }
        ]
      },
      addFormRules() {
        return {
          name: [
            { required: true, message: '设备名称不能为空', trigger: 'blur' },
            { max: 50, message: '设备名称不能超过五十位', trigger: 'blur' }
          ],
          productionLineId: [
            { required: true, message: '所属产线不能为空', trigger: 'blur' }
          ],
          equipmentId: [
            { required: true, message: '设备编号不能为空', trigger: 'blur' }
          ],
          lowerLimit: [
            {
              required: true,
              message: '良率预警下限不能为空',
              trigger: 'blur'
            },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value <= 0 || value >= 100) {
                  callback(
                    new Error('良率预警下限为0到100之间整数，不可输入非数字')
                  )
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ]
        }
      },
      updateFormRules() {
        return {
          name: [
            { required: true, message: '设备名称不能为空', trigger: 'blur' },
            { max: 50, message: '设备名称不能超过五十位', trigger: 'blur' }
          ],
          productionLineId: [
            { required: true, message: '所属产线不能为空', trigger: 'blur' }
          ],
          equipmentId: [
            { required: true, message: '设备编号不能为空', trigger: 'blur' }
          ],
          lowerLimit: [
            {
              required: true,
              message: '良率预警下限不能为空',
              trigger: 'blur'
            },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value <= 0 || value >= 100) {
                  callback(
                    new Error('良率预警下限为0到100之间整数，不可输入非数字')
                  )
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
    mounted() {
      this.allProductionLine()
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
      dialogClose() {
        this.$refs['roleForm'].resetFields()
      },
      allProductionLine() {
        allProductionLine().then((data) => {
          this.productOption = data.data.map((item) => {
            return {
              label: item.name,
              value: item.productionLineId
            }
          })
        })
      },
      delRow(data) {
        let param = {
          equipmentId: data.equipmentId
        }
        return del(param)
      }
    }
  }
</script>

<style scoped></style>
