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
  import { gaugeYieldPageQuery } from '@/api/warning'
  import { listAvailableGauge } from '@/api/gauge'

  export default {
    name: 'GaugeYield',
    data() {
      return {
        gaugeList: [],
        queryFunction: gaugeYieldPageQuery,
        queryFormData: {
          gaugeCodes: '',
          gaugeName: '',
          warningTimeInterval: []
        },
        tableColumns: [
          { label: '治具编码', prop: 'gaugeCode' },
          { label: '治具名称', prop: 'gaugeName' },
          {
            label: '良率预警值下限（%）',
            prop: 'yieldLimit',
            formatter: (row) => row.yieldLimit + '%'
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
            prop: 'gaugeCodes',
            placeholder: '治具编码',
            options: this.gaugeList,
            multiple: true,
            clearable: true
          },
          { itemType: 'input', prop: 'gaugeName', placeholder: '治具名称' },
          {
            itemType: 'datePicker',
            prop: 'warningTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ]
      }
    },
    mounted() {
      this.initSelect()
      if (this.$route.params.gaugeCodes) {
        this.queryFormData.gaugeCodes = this.$route.params.gaugeCodes
        this.$refs.curdPage.query(this.queryFormData)
      }
    },
    methods: {
      initSelect() {
        listAvailableGauge().then((res) => {
          this.gaugeList = res.data.map((item) => {
            return {
              label: item.gaugeCode,
              value: item.gaugeCode
            }
          })
        })
      }
    }
  }
</script>

<style scoped></style>
