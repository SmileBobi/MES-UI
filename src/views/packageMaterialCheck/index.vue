<!--  客户物料对照 -->
<template>
  <div>
    <curd-page
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :showOperation="false"
    ></curd-page>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/packageMaterialCheck'

  export default {
    name: 'PackageMaterialCheck',
    data() {
      return {
        pageQueryFunction: pageQuery,
        queryFormData: {
          serialNumber: '',
          customId: '',
          factoryMaterialNumber: '',
          customMaterialNumber: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'innerBoxLabel', placeholder: '箱号编码' },
          { itemType: 'input', prop: 'serialNumber', placeholder: '序列号' },
          { itemType: 'input', prop: 'materialCode', placeholder: '厂内料号' },
          { itemType: 'input', prop: 'customId', placeholder: '客户编码' },
          {
            itemType: 'input',
            prop: 'customMaterialCode',
            placeholder: '客户物料编码'
          },
          {
            itemType: 'select',
            prop: 'validationResult',
            placeholder: '验证结果',
            enum: 'HANDLE_RESULT_STATUS'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ],
        tableColumns: [
          { label: '序号', type: 'index', width: '50' },
          { label: '内箱标签', prop: 'innerBoxLabel' },
          { label: '外箱标签', prop: 'outerBoxLabel' },
          { label: '序列号', prop: 'serialNumber' },
          { label: '厂内料号', prop: 'materialCode' },
          { label: '客户编码', prop: 'customId' },
          { label: '客户物料编码', prop: 'customMaterialCode' },
          {
            label: '验证结果',
            prop: 'validationResult',
            enumType: 'HANDLE_RESULT_STATUS'
          },
          { label: '操作人', prop: 'createUser' },
          { label: '操作时间', prop: 'createTime' }
        ]
      }
    }
  }
</script>

<style scoped></style>
