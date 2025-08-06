<template>
  <div>
    <curd-page
      ref="rolePage"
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
      :header-action="false"
      :del-function="delRow"
      export-identifier="serialNumberRuleExport"
      export-file-name="序列号编码规则数据"
      @operationChange="operationChange"
      :add-form-slots="addFormSlots"
      :edit-form-slots="updateFormSlots"
      :addFormColumn="2"
      :update-form-column="2"
      dialogWidth="850px"
      curdFormLabelWidth="130px"
      operation-width="160px"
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
          disabled
        ></filter-select>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery, add, edit, del } from '@/api/codeRules'
  import FilterSelect from '@/components/FilterSelect'
  import { queryAll } from '@/api/material/material'
  export default {
    components: { FilterSelect },
    data() {
      return {
        materialList: [],
        pageQueryFunction: pageQuery,
        addFunction: add,
        editFunction: edit,
        operation: '',
        queryFormData: {
          materialCode: '',
          updateUser: ''
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'materialCode', placeholder: '物料编码' },
          { itemType: 'input', prop: 'updateUser', placeholder: '修改人' }
        ],
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '物料编码', prop: 'materialCode' },
          { label: '物料名称', prop: 'materialName' },
          { label: '编码规则', prop: 'rule' },
          { label: '索引', prop: 'codeIndex' },
          { label: '条码位数', prop: 'digit' },
          { label: '机种代码', prop: 'machineTypeCode' },
          { label: 'BusBar厂商代码', prop: 'busBarCode', width: 130 },
          { label: 'Flex厂商代码', prop: 'flexCode', width: 130 },
          { label: 'TCO厂商代码', prop: 'tcoCode', width: 130 },
          { label: 'Rev信息', prop: 'revInformation' },
          { label: '生产日期', prop: 'productTime' },
          { label: '生产线体班别', prop: 'lineClass', width: 130 },
          { label: '流水号位数', prop: 'serialNumberDigit', width: 130 },
          { label: '编码顺序', prop: 'encodingTypeDesc', width: 130 },
          { label: '操作时间', prop: 'updateTime' },
          { label: '创建人', prop: 'createUser' },
          { label: '修改人', prop: 'updateUser' }
        ],
        addFormSlots: [
          {
            slotName: 'materialCode',
            curdSlotName: 'materialCode'
          }
        ],
        updateFormSlots: [
          {
            slotName: 'materialCode',
            curdSlotName: 'materialCode'
          }
        ],
        addFormData: {
          materialCode: '',
          rule: '',
          codeIndex: '',
          digit: '',
          machineTypeCode: '',
          busBarCode: '',
          flexCode: '',
          tcoCode: '',
          revInformation: '',
          productTime: '',
          lineClass: '',
          serialNumberDigit: '',
          encodingType: ''
        },
        addFormRules: {
          materialCode: [
            { required: true, message: '物料编码不能为空', trigger: 'blur' }
          ],
          rule: [
            { required: true, message: '编码规则不能为空', trigger: 'blur' }
          ],
          codeIndex: [
            { required: true, message: '索引不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value < 0 || value >= 100) {
                  callback(new Error('索引为整数，不可输入非数字'))
                } else {
                  callback()
                }
              }
            }
          ],
          digit: [
            { required: true, message: '条码位数不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value <= 0 || value >= 100) {
                  callback(new Error('条码位数为整数，不可输入非数字'))
                } else {
                  callback()
                }
              }
            }
          ],
          machineTypeCode: [
            { required: true, message: '机种代码不能为空', trigger: 'blur' }
          ],
          busBarCode: [
            {
              required: true,
              message: 'BusBar厂商代码不能为空',
              trigger: 'blur'
            }
          ],
          flexCode: [
            { required: true, message: 'Flex厂商代码不能为空', trigger: 'blur' }
          ],
          tcoCode: [
            { required: true, message: 'TCO厂商代码不能为空', trigger: 'blur' }
          ],
          revInformation: [
            { required: true, message: 'Rev信息不能为空', trigger: 'blur' }
          ],
          productTime: [
            { required: true, message: '生产日期不能为空', trigger: 'blur' }
          ],
          lineClass: [
            { required: true, message: '生产线体班别不能为空', trigger: 'blur' }
          ],
          serialNumberDigit: [
            { required: true, message: '流水号位数不能为空', trigger: 'blur' }
          ],
          encodingType: [
            { required: true, message: '编码顺序不能为空', trigger: 'blur' }
          ]
        },
        updateFormRules: {
          materialCode: [
            { required: true, message: '物料编码不能为空', trigger: 'blur' }
          ],
          rule: [
            { required: true, message: '编码规则不能为空', trigger: 'blur' }
          ],
          codeIndex: [
            { required: true, message: '索引不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value < 0 || value >= 100) {
                  callback(new Error('索引为整数，不可输入非数字'))
                } else {
                  callback()
                }
              }
            }
          ],
          digit: [
            { required: true, message: '条码位数不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value <= 0 || value >= 100) {
                  callback(new Error('条码位数为整数，不可输入非数字'))
                } else {
                  callback()
                }
              }
            }
          ],
          machineTypeCode: [
            { required: true, message: '机种代码不能为空', trigger: 'blur' }
          ],
          busBarCode: [
            {
              required: true,
              message: 'BusBar厂商代码不能为空',
              trigger: 'blur'
            }
          ],
          flexCode: [
            { required: true, message: 'Flex厂商代码不能为空', trigger: 'blur' }
          ],
          tcoCode: [
            { required: true, message: 'TCO厂商代码不能为空', trigger: 'blur' }
          ],
          revInformation: [
            { required: true, message: 'Rev信息不能为空', trigger: 'blur' }
          ],
          productTime: [
            { required: true, message: '生产日期不能为空', trigger: 'blur' }
          ],
          lineClass: [
            { required: true, message: '生产线体班别不能为空', trigger: 'blur' }
          ],
          serialNumberDigit: [
            { required: true, message: '流水号位数不能为空', trigger: 'blur' }
          ],
          encodingType: [
            { required: true, message: '编码顺序不能为空', trigger: 'blur' }
          ]
        }
      }
    },
    computed: {
      addFormConfig() {
        return [
          {
            itemType: 'select',
            prop: 'materialCode',
            label: '物料编号',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'rule',
            label: '编码规则'
          },
          { itemType: 'input', prop: 'codeIndex', label: '索引' },
          { itemType: 'input', prop: 'digit', label: '条码位数' },
          { itemType: 'input', prop: 'machineTypeCode', label: '机种代码' },
          { itemType: 'input', prop: 'busBarCode', label: 'BusBar厂商代码' },
          { itemType: 'input', prop: 'flexCode', label: 'Flex厂商代码' },
          { itemType: 'input', prop: 'tcoCode', label: 'TCO厂商代码' },
          { itemType: 'input', prop: 'revInformation', label: 'Rev信息' },
          {
            itemType: 'select',
            prop: 'productTime',
            label: '生产日期',
            enum: 'PRODUCT_TIME_STATUS'
          },
          {
            itemType: 'select',
            prop: 'lineClass',
            label: '生产线体班别',
            enum: 'LINE_CLASS_STATUS'
          },
          { itemType: 'input', prop: 'serialNumberDigit', label: '流水号位数' },
          {
            itemType: 'select',
            prop: 'encodingType',
            label: '编码顺序',
            enum: 'ENCODING_TYPE'
          }
        ]
      },
      updateFormConfig() {
        return [
          {
            itemType: 'select',
            prop: 'materialCode',
            label: '物料编号',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'rule',
            label: '编码规则'
          },
          { itemType: 'input', prop: 'codeIndex', label: '索引' },
          { itemType: 'input', prop: 'digit', label: '条码位数' },
          { itemType: 'input', prop: 'machineTypeCode', label: '机种代码' },
          { itemType: 'input', prop: 'busBarCode', label: 'BusBar厂商代码' },
          { itemType: 'input', prop: 'flexCode', label: 'Flex厂商代码' },
          { itemType: 'input', prop: 'tcoCode', label: 'TCO厂商代码' },
          { itemType: 'input', prop: 'revInformation', label: 'Rev信息' },
          {
            itemType: 'select',
            prop: 'productTime',
            label: '生产日期',
            enum: 'PRODUCT_TIME_STATUS'
          },
          {
            itemType: 'select',
            prop: 'lineClass',
            label: '生产线体班别',
            enum: 'LINE_CLASS_STATUS'
          },
          { itemType: 'input', prop: 'serialNumberDigit', label: '流水号位数' },
          {
            itemType: 'select',
            prop: 'encodingType',
            label: '编码顺序',
            enum: 'ENCODING_TYPE'
          }
        ]
      }
    },
    mounted() {
      this.initMaterialList()
    },
    methods: {
      operationChange(operation) {
        this.operation = operation
        console.log('operation:', operation)
      },
      delRow(data) {
        let param = {
          id: data.id
        }
        return del(param)
      },
      initMaterialList() {
        queryAll().then((res) => {
          this.materialList = res.data
        })
      }
    }
  }
</script>

<style scoped></style>
