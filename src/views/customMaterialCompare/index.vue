<!--  客户物料对照 -->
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
      :update-form-config="updateFormConfig"
      :update-form-rules="updateFormRules"
      :update-function="editFunction"
      :del-function="delRow"
    ></curd-page>
  </div>
</template>

<script>
  import { pageQuery, add, edit, del } from '@/api/mesCustomMaterialComparison'
  import { queryAllCustomids } from '@/api/custom'
  import { queryAll } from '@/api/material/material'
  export default {
    name: 'MesComparison',
    data() {
      return {
        pageQueryFunction: pageQuery,
        editFunction: edit,
        addFunction: add,
        customList: [],
        materialList: [],
        queryFormData: {
          serialNumber: '',
          customId: '',
          factoryMaterialNumber: '',
          customMaterialNumber: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'serialNumber', placeholder: '编号' },
          { itemType: 'input', prop: 'customId', placeholder: '客户' },
          {
            itemType: 'input',
            prop: 'factoryMaterialNumber',
            placeholder: '厂内料号'
          },
          {
            itemType: 'input',
            prop: 'customMaterialNumber',
            placeholder: '客户料号'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ],
        tableColumns: [
          { label: '编号', prop: 'serialNumber' },
          { label: '客户', prop: 'customId' },
          { label: '厂内料号', prop: 'factoryMaterialNumber' },
          { label: '客户料号', prop: 'customMaterialNumber' },
          { label: '规格', prop: 'specification' },
          // { label: '版本号位数', prop: 'versionDigit' },
          { label: '创建时间', prop: 'createTime' }
        ],
        addFormData: {
          customId: '',
          factoryMaterialNumber: '',
          customMaterialNumber: '',
          specification: ''
        },
        addFormRules: {
          customId: [
            { required: true, message: '客户必填', trigger: 'blur' },
            { max: 8, message: '客户编码长度不能超过8位', trigger: 'blur' }
          ],
          factoryMaterialNumber: [
            { required: true, message: '厂内料号必填', trigger: 'blur' },
            { max: 50, message: '厂内料号长度不能超过50位', trigger: 'blur' }
          ],
          customMaterialNumber: [
            { required: true, message: '客户料号必填', trigger: 'blur' },
            { max: 50, message: '客户料号长度不能超过50位', trigger: 'blur' }
          ],
          specification: [
            { required: true, message: '规格必填', trigger: 'blur' },
            { max: 200, message: '规格长度不能超过200位', trigger: 'blur' }
          ]
        },
        updateFormRules: {
          customId: [
            { required: true, message: '客户必填', trigger: 'blur' },
            { max: 8, message: '客户编码长度不能超过8位', trigger: 'blur' }
          ],
          factoryMaterialNumber: [
            { required: true, message: '厂内料号必填', trigger: 'blur' },
            { max: 50, message: '厂内料号长度不能超过50位', trigger: 'blur' }
          ],
          customMaterialNumber: [
            { required: true, message: '客户料号必填', trigger: 'blur' },
            { max: 50, message: '客户料号长度不能超过50位', trigger: 'blur' }
          ],
          specification: [
            { required: true, message: '规格必填', trigger: 'blur' },
            { max: 200, message: '规格长度不能超过200位', trigger: 'blur' }
          ]
        }
      }
    },
    computed: {
      addFormConfig() {
        return [
          {
            itemType: 'select',
            prop: 'customId',
            label: '客户',
            options: this.customList,
            filterable: true
          },
          {
            itemType: 'filterSelect',
            prop: 'factoryMaterialNumber',
            label: '厂内料号',
            options: this.materialList,
            filterable: true
          },
          {
            itemType: 'input',
            prop: 'customMaterialNumber',
            label: '客户料号'
          },
          { itemType: 'input', prop: 'specification', label: '规格' }
          // { itemType: 'input', prop: 'versionDigit', label: '版本号位数' }
        ]
      },
      updateFormConfig() {
        return [
          {
            itemType: 'select',
            prop: 'customId',
            label: '客户',
            options: this.customList,
            filterable: true,
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'factoryMaterialNumber',
            label: '厂内料号',
            options: this.materialList,
            filterable: true,
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'customMaterialNumber',
            label: '客户料号'
          },
          { itemType: 'input', prop: 'specification', label: '规格' }
          // { itemType: 'input', prop: 'versionDigit', label: '版本号位数' }
        ]
      }
    },
    mounted() {
      this.initCustomIds()
      this.initMaterialList()
    },
    methods: {
      delRow(data) {
        let param = {
          serialNumber: data.serialNumber
        }
        return del(param)
      },
      initCustomIds() {
        queryAllCustomids().then((res) => {
          this.customList = res.data.map((item) => {
            return {
              label: item.customId,
              value: item.customId
            }
          })
        })
      },
      initMaterialList() {
        queryAll().then((res) => {
          this.materialList = res.data.map((item) => {
            return {
              label: item.code,
              value: item.code
            }
          })
        })
      }
      // addFunction() {
      //   console.log(this.addFormData)
      //   return add()
      // }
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
