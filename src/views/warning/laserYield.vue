<template>
  <div>
    <curd-page
      ref="curdPage"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="queryFunction"
      :show-operation="false"
      :table-columns="tableColumns"
    ></curd-page>
  </div>
</template>

<script>
  import { equipmentYieldPageQuery } from '@/api/warning'
  import { listLaserWeldAvailable } from '@/api/equipment'

  export default {
    name: 'LaserYieldWarning',
    data() {
      return {
        equipmentList: [],
        queryFunction: equipmentYieldPageQuery,
        queryFormData: {
          equipmentIds: '',
          equipmentName: '',
          warningTimeInterval: [],
          reportType: '1005'
        },
        tableColumns: [
          { label: '设备编码', prop: 'equipmentId' },
          { label: '设备名称', prop: 'equipmentName' },
          {
            label: '良率预警值下限（%）',
            prop: 'yieldLimit',
            formatter: (row) => row.yieldLimit / 100 + '%'
          },
          {
            label: '良率（%）',
            prop: 'currentYield',
            formatter: (row) => row.currentYield + '%'
          },
          { label: '预警时间', prop: 'warningTime' }
        ]
      }
    },
    computed: {
      queryFormConfig() {
        return [
          {
            itemType: 'select',
            prop: 'equipmentIds',
            placeholder: '设备编码',
            multiple: true,
            options: this.equipmentList,
            clearable: true
          },
          { itemType: 'input', prop: 'equipmentName', placeholder: '设备名称' },
          {
            itemType: 'datePicker',
            prop: 'warningTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ]
      }
    },
    beforeMount() {
      if (this.$route.params.equipmentIds) {
        this.queryFormData.equipmentIds = this.$route.params.equipmentIds
      }
    },
    mounted() {
      this.initSelect()
      if (this.queryFormData.equipmentIds) {
        this.$refs.curdPage.query(this.queryFormData)
      }
    },
    methods: {
      initSelect() {
        listLaserWeldAvailable().then((res) => {
          this.equipmentList = res.data.map((item) => {
            return {
              label: item.equipmentId,
              value: item.equipmentId
            }
          })
        })
      }
    }
  }
</script>

<style scoped></style>
