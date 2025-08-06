<template>
  <select-form
    :table-columns="machineTypeTableColumns"
    :query-function="machineTypePageQuery"
    :query-form-config="machineTypeQueryFormConfig"
    :query-form-data="machineTypeQueryFormData"
    v-on="$listeners"
    v-bind="$attrs"
  >
    <template #default>
      <slot></slot>
    </template>
  </select-form>
</template>

<script>
  import { pageQuery as machineTypePageQuery } from '@/api/machineType'

  export default {
    name: 'MachineTypeSelect',
    data() {
      return {
        machineTypePageQuery: machineTypePageQuery,
        machineTypeQueryFormConfig: [
          { itemType: 'input', prop: 'machineTypeId', placeholder: '单据编号' },
          { itemType: 'input', prop: 'name', placeholder: '机种名称' },
          {
            itemType: 'select',
            prop: 'workshopId',
            placeholder: '所属车间',
            options: this.workshopList
          }
        ],
        machineTypeQueryFormData: {
          machineTypeId: '',
          name: '',
          workshopId: ''
        },
        machineTypeTableColumns: [
          { label: '单据编号', prop: 'machineTypeId' },
          { label: '机种名称', prop: 'name' },
          { label: '所属车间', prop: 'workshopName' }
        ]
      }
    }
  }
</script>

<style scoped></style>
