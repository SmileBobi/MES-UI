<template>
  <div>
    <curd-page
      ref="pageRef"
      :table-columns="tableColumns"
      :query-function="pageQueryFunction"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :add-form-config="addFormConfig"
      :add-form-data="addFormData"
      :add-form-rules="addFormRules"
      :add-function="addFunction"
      @operationChange="operationChange"
      :add-form-slots="addFormSlots"
      curdFormLabelWidth="120px"
      :addFormColumn="1"
      dialogWidth="500px"
      :del-function="delRow"
    >
      <template v-slot:materialCode="scope">
        <filter-select
          v-model="addFormData.materialCode"
          v-if="operation === 'add'"
          :options="materialList"
          option-label="code"
          option-value="code"
        ></filter-select>
        <filter-select
          v-model="scope.form.materialCode"
          :options="materialList"
          v-if="operation === 'update'"
          option-label="code"
          option-value="code"
        ></filter-select>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import {
    pageQuery,
    add,
    del
  } from '@/api/tcoRetrospect/feddingRelation/feedingRelation'
  import { queryAll } from '@/api/material/material'
  import FilterSelect from '@/components/FilterSelect'

  export default {
    name: 'feedingRelation',
    components: { FilterSelect },
    data() {
      return {
        operation: '',
        materialList: [],
        pageQueryFunction: pageQuery,
        addFunction: add,
        addFormSlots: [
          {
            slotName: 'materialCode',
            curdSlotName: 'materialCode'
          }
        ],
        queryFormData: {
          materialCode: '',
          createNickname: '',
          createTimeInterval: []
        },
        addFormData: {
          materialCode: '',
          model: '',
          length: ''
        },
        addFormRules: {
          materialCode: [
            { required: true, message: 'TCO料号不能为空', trigger: 'blur' }
          ],
          model: [{ required: true, message: '型号不能为空', trigger: 'blur' }],

          length: [
            { required: true, trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value <= 0 || value >= 100) {
                  callback(
                    new Error('条码限制长度为0到100之间整数，不可输入非数字')
                  )
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ]
        },
        tableColumns: [
          { label: '序号', type: 'index', width: '50' },
          { label: 'TCO料号', prop: 'materialCode' },
          { label: '型号', prop: 'model' },
          { label: '条码限制长度', prop: 'length' },
          { label: '创建时间', prop: 'createTime' },
          { label: '创建人', prop: 'createUser' }
        ],
        /******* 查询结果展示 ********/
        selectedRows: []
      }
    },
    computed: {
      queryFormConfig() {
        return [
          { itemType: 'input', prop: 'materialCode', placeholder: 'TCO料号' },
          { itemType: 'input', prop: 'createNickname', placeholder: '创建人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '创建开始时间',
            endPlaceholder: '创建结束时间'
          }
        ]
      },
      addFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'materialCode',
            label: 'TCO料号',
            placeholder: '请选择',
            hasSlot: true
          },
          { itemType: 'input', prop: 'model', label: '型号' },
          { itemType: 'input', prop: 'length', label: '条码限制长度' }
        ]
      }
    },
    methods: {
      operationChange(operation) {
        this.operation = operation
        console.log('operation:', operation)
      },
      initMaterialList() {
        queryAll().then((res) => {
          this.materialList = res.data
        })
      },
      delRow(data) {
        let param = {
          materialCode: data.materialCode
        }
        return del(param)
      }
    },
    mounted() {
      this.initMaterialList()
    }
  }
</script>

<style scoped></style>
