<template>
  <div>
    <curd-page
      :table-columns="tableColumns"
      :query-function="pageQuery"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      ref="curdPage"
      checkbox
      @onSelect="handleSelectionChange"
      :show-operation="false"
    >
      <template #more-actions>
        <custom-upload
          identifier="FixedAssetImport"
          template-file-name="固定资产卡片模板文件"
        >
          <el-button>导入</el-button>
        </custom-upload>
        <fixedAssetPrinter
          :isEditPrintNum="true"
          :editPrintNumToDefalut="printNum"
          style="margin-left: 10px"
          :isShow="false"
          :print-data="printData"
          :print-disable="printDisable"
          :print-type="printType"
        />
      </template>
    </curd-page>
  </div>
</template>

<script>
  import FixedAssetPrinter from '@/components/FixedAssetPrinter'
  import { pageQuery } from '@/api/fixedAsset'
  export default {
    name: 'PrintFactoryLabelList',
    components: { FixedAssetPrinter },
    data() {
      return {
        printNum: 1,
        pageQuery: pageQuery,
        printDisable: true,
        queryFormData: {
          type: '',
          tagNum: '',
          name: '',
          description: '',
          enableDate: [],
          department: '',
          createTimeInterval: [],
          createNickname: ''
        },
        tableColumns: [
          { label: '资产类别', prop: 'type', width: 200 },
          { label: '资产标签号', prop: 'tagNum' },
          { label: '资产名称', prop: 'name' },
          { label: '资产描述', prop: 'description' },
          { label: '管理部门', prop: 'department' },
          { label: '启用日期', prop: 'enableDate' },
          { label: '导入人', prop: 'createUserName' },
          { label: '导入时间', prop: 'createTime' }
        ],
        labelPrintData: {
          list: [],
          name: '',
          enableDate: '',
          department: ''
        }
      }
    },

    computed: {
      queryFormConfig() {
        return [
          { itemType: 'input', prop: 'type', placeholder: '资产类别' },
          { itemType: 'input', prop: 'tagNum', placeholder: '客户标签号' },
          {
            itemType: 'input',
            prop: 'name',
            placeholder: '资产名称'
          },
          {
            itemType: 'input',
            prop: 'description',
            placeholder: '资产描述'
          },
          {
            itemType: 'datePicker',
            prop: 'enableDate',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd',
            startPlaceholder: '启用开始时间',
            endPlaceholder: '启用结束时间'
          },
          { itemType: 'input', prop: 'department', placeholder: '管理部门' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '导入开始时间',
            endPlaceholder: '导入结束时间'
          },
          { itemType: 'input', prop: 'createNickname', placeholder: '导入人' }
        ]
      },

      printType() {
        return 'fixedAsset'
      },
      printData() {
        return {
          list: this.labelPrintData.list,
          tagNum: this.labelPrintData.tagNum,
          name: this.labelPrintData.name,
          enableDate: this.labelPrintData.enableDate,
          department: this.labelPrintData.department
        }
      }
    },
    mounted() {},
    methods: {
      handleSelectionChange(val) {
        console.log(val)
        this.selectedMaterial = val
        if (this.selectedMaterial.length > 0) {
          this.printDisable = false
          this.labelPrintData.list = val
        } else {
          this.printDisable = true
        }
      }
    }
  }
</script>

<style scoped>
  .el_col_import {
    margin-left: 10px;
  }
</style>
