<template>
  <div>
    <curd-page
      ref="haltCleanPage"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :add-form-config="addFormConfig"
      :add-form-data="addFormData"
      :add-form-rules="addFormRules"
      :add-function="addFunction"
      :header-action="false"
      export-identifier="shutdownCleanMaterialExport"
      export-file-name="停机清料记录数据"
      :add-form-slots="addFormSlots"
      :show-operation="false"
      curdFormLabelWidth="110px"
    >
      <template v-slot:productionLineId="scope">
        <filter-select
          v-model="addFormData.productionLineId"
          :options="productOption"
          option-label="label"
          option-value="value"
        ></filter-select>
      </template>
      <template v-slot:equipmentId="scope">
        <filter-select
          v-model="addFormData.equipmentId"
          :options="equipmentOptions"
          option-label="label"
          option-value="value"
        ></filter-select>
      </template>
      <template v-slot:finishedProductMaterialCode="scope">
        <filter-select
          v-model="addFormData.finishedProductMaterialCode"
          :options="materialList"
          option-label="code"
          option-value="code"
          @change="materialCodeChange"
        ></filter-select>
      </template>
      <template v-slot:shipmentItemNo="scope">
        <filter-select
          v-model="addFormData.shipmentItemNo"
          :options="shipmentItemList"
          option-label="tcoMaterialCode"
          option-value="tcoMaterialCode"
        ></filter-select>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery, add, getLastFeeding } from '@/api/tcoRetrospect/haltClean'
  import FilterSelect from '@/components/FilterSelect'
  import { queryAllEqu } from '@/api/equipment'
  import { allProductionLine } from '@/api/productionLine'
  import { queryAll } from '@/api/material/material'
  import { getMaterialBill } from '@/api/tcoRetrospect/feeding/feeding'
  export default {
    components: { FilterSelect },
    data() {
      return {
        productOption: [],
        equipmentOptions: [],
        materialList: [],
        shipmentItemList: [],
        pageQueryFunction: pageQuery,
        queryFormData: {
          productionLineName: '',
          equipmentName: '',
          finishedProductMaterialCode: '',
          shipmentItemNo: '',
          createNickname: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'productionLineName', placeholder: '产线' },
          { itemType: 'input', prop: 'equipmentName', placeholder: '设备' },
          {
            itemType: 'input',
            prop: 'finishedProductMaterialCode',
            placeholder: '成品料号'
          },
          { itemType: 'input', prop: 'shipmentItemNo', placeholder: 'TCO料号' },
          { itemType: 'input', prop: 'createNickname', placeholder: '操作人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '投料开始时间',
            endPlaceholder: '投料结束时间'
          }
        ],
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '产线', prop: 'productionLineName' },
          { label: '停机清料设备', prop: 'equipmentName' },
          { label: '成品料号', prop: 'finishedProductMaterialCode' },
          { label: 'TCO料号', prop: 'shipmentItemNo' },
          { label: '停机时长（min）', prop: 'shutdownDuration' },
          { label: '开始停机时间', prop: 'startTime' },
          { label: '结束停机时间', prop: 'endTime' },
          { label: '操作人', prop: 'updateUser' },
          { label: '操作时间', prop: 'endTime' }
        ],
        addFormSlots: [
          {
            slotName: 'productionLineId',
            curdSlotName: 'productionLineId'
          },
          {
            slotName: 'equipmentId',
            curdSlotName: 'equipmentId'
          },
          {
            slotName: 'finishedProductMaterialCode',
            curdSlotName: 'finishedProductMaterialCode'
          },
          {
            slotName: 'shipmentItemNo',
            curdSlotName: 'shipmentItemNo'
          }
        ],

        addFormData: {
          productionLineId: '',
          equipmentId: '',
          finishedProductMaterialCode: '',
          shipmentItemNo: ''
        },
        addFormRules: {
          productionLineId: [
            { required: true, message: '产线不能为空', trigger: 'blur' }
          ],
          equipmentId: [
            { required: true, message: '停机清料设备不能为空', trigger: 'blur' }
          ],
          finishedProductMaterialCode: [
            { required: true, message: '成品料号不能为空', trigger: 'blur' }
          ],
          shipmentItemNo: [
            { required: true, message: 'TCO料号不能为空', trigger: 'blur' }
          ],
          shutdownDuration: [
            { required: true, message: '停机时长不能为空', trigger: 'blur' }
          ]
        }
      }
    },
    computed: {
      addFormConfig() {
        return [
          {
            itemType: 'select',
            prop: 'productionLineId',
            label: '产线',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'equipmentId',
            label: '停机清料设备',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'finishedProductMaterialCode',
            label: '成品料号',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'shipmentItemNo',
            label: 'TCO料号',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'shutdownDuration',
            label: '停机时长(min)'
          }
        ]
      }
    },
    mounted() {
      this.allProductionLine()
      this.queryAllEqu()
      this.initMaterialList()
    },

    methods: {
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
      queryAllEqu() {
        queryAllEqu().then((res) => {
          if (res.success) {
            let list = res.data
            list.forEach((item) => {
              this.equipmentOptions.push({
                value: item.equipmentId,
                label: item.equipmentId + '/' + item.name
              })
            })
          }
        })
      },
      initMaterialList() {
        queryAll().then((res) => {
          this.materialList = res.data
        })
      },
      materialCodeChange(e) {
        let data = {
          materialCode: e,
          pageIndex: 1,
          pageSize: 10
        }
        getMaterialBill(data).then((res) => {
          this.shipmentItemList = res.data
        })
      },
      addFunction() {
        console.log(this.addFormData)
        let data = {
          finishedProductMaterialCode:
            this.addFormData.finishedProductMaterialCode,
          productionLineId: this.addFormData.productionLineId,
          shipmentItemNo: this.addFormData.shipmentItemNo
        }
        getLastFeeding(data).then((res) => {
          if (res.data == 0) {
            return add(this.addFormData).then((res) => {
              this.$refs.haltCleanPage.$refs.dialogForm.reset()
              this.$refs.haltCleanPage.dialogVisible = false
              this.$refs.haltCleanPage.query(this.queryFormData)
            })
          } else {
            this.$confirm(
              '该设备中上次投料记录剩余可用数量为 ' +
                res.data +
                '，个请确认是否停机清料',
              '提示',
              {
                confirmButtonText: '确认',
                cancelButtonText: '取消',
                type: 'warning'
              }
            )
              .then(() => {
                return add(this.addFormData)
              })
              .catch(() => {
                this.$refs.haltCleanPage.$refs.dialogForm.reset()
                return (this.$refs.haltCleanPage.dialogVisible = false)
              })
          }
        })
      }
    }
  }
</script>

<style scoped></style>
