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
      :del-function="delRow"
      curdFormLabelWidth="110px"
      :add-form-slots="addFormSlots"
      operation-width="150px"
    >
      <template v-slot:materialCode>
        <filter-select
          v-model="addFormData.materialCode"
          :options="materialList"
          option-label="code"
          option-value="code"
        ></filter-select>
      </template>
      <template v-slot:gaugeCode>
        <filter-select
          v-model="addFormData.gaugeCode"
          :options="gaugeList"
          option-label="gaugeCode"
          option-value="gaugeCode"
        ></filter-select>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery, add, del } from '@/api/preProcess/materialMould'
  import FilterSelect from '@/components/FilterSelect'
  import { queryAll } from '@/api/material/material'
  import { listAvailableGauge } from '@/api/gauge'
  export default {
    components: { FilterSelect },
    data() {
      return {
        pageQueryFunction: pageQuery,
        addFunction: add,
        materialList: [],
        gaugeList: [],
        queryFormData: {
          materialCode: '',
          gaugeCode: '',
          createNickname: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'materialCode', placeholder: '物料编码' },
          { itemType: 'input', prop: 'gaugeCode', placeholder: '模/治具编码' },
          { itemType: 'input', prop: 'createNickname', placeholder: '操作人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ],
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '物料编码', prop: 'materialCode' },
          { label: '物料名称', prop: 'materialName' },
          { label: '模/治具编码', prop: 'gaugeCode' },
          { label: '操作时间', prop: 'createTime' },
          { label: '操作人', prop: 'createUserName' }
        ],
        addFormSlots: [
          {
            slotName: 'materialCode',
            curdSlotName: 'materialCode'
          },
          {
            slotName: 'gaugeCode',
            curdSlotName: 'gaugeCode'
          }
        ],

        addFormData: {
          materialCode: '',
          gaugeCode: ''
        },
        addFormRules: {
          materialCode: [
            { required: true, message: '物料编号必填', trigger: 'blur' }
          ],
          gaugeCode: [
            { required: true, message: '模/治具编码必填', trigger: 'blur' }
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
            itemType: 'select',
            prop: 'gaugeCode',
            label: '模/治具编码',
            hasSlot: true
          }
        ]
      }
    },
    mounted() {
      this.initMaterialList()
      this.initGaugeList()
    },
    methods: {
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
      },
      initGaugeList() {
        listAvailableGauge().then((res) => {
          this.gaugeList = res.data
        })
      }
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
