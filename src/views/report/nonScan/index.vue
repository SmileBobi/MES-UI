<template>
  <div class="common-container">
    <custom-form
      ref="weldForm"
      label-width="100px"
      :form-config="nonScanFormConfig"
      :rules="weldRules"
      :model="weldFormData"
      label-position="right"
      footer-align="center"
    >
      <template slot="orderId" slot-scope="scope">
        <input-search
          v-model="weldFormData.orderId"
          :tableColumns="tableColumns"
          :query-form-data="queryFormData"
          :query-form-config="queryFormConfig"
          :query-function="searchFunction"
          v-bind="scope"
          :status="1"
          v-on="$listeners"
          @inputSearchChange="searchChange"
          dialogTitle="订单数据"
          placeholder="搜索"
        ></input-search>
      </template>
      <template #materialCode>
        <filter-select
          v-model="weldFormData.materialCode"
          :options="materialList"
          option-label="workProcedureName"
          option-value="id"
          @change="formChange"
        ></filter-select>
      </template>

      <template #footer>
        <span></span>
      </template>
    </custom-form>
    <custom-form
      ref="weldForm"
      label-width="100px"
      :form-config="fixtureConfig"
      :model="fixtureData"
      label-position="right"
      footer-align="center"
      v-if="isFixtureform"
    >
      <template #footer>
        <span></span>
      </template>
    </custom-form>
    <custom-form
      ref="weldForm"
      label-width="100px"
      :form-config="orderConfig"
      :model="orderFormData"
      label-position="right"
      footer-align="center"
    >
      <template #footer>
        <el-button @click="beginReport">开始报工</el-button>
      </template>
    </custom-form>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/productOrder'
  import { mapGetters } from 'vuex'
  import {
    getNonScanWorkProcedure,
    getSwitchToNum,
    getCurrentPassNum,
    report
  } from '@/api/nonScanList'
  import FilterSelect from '@/components/FilterSelect'
  export default {
    components: { FilterSelect },
    computed: {
      ...mapGetters({
        username: 'user/username',
        equipmentId: 'user/equipmentId',
        equipmentName: 'user/equipmentName',
        productionLineName: 'user/productionLineName'
      }),
      nonScanFormConfig() {
        return [
          { itemType: 'title', value: '工序信息' },
          {
            label: '订单编号',
            hasSlot: true,
            prop: 'orderId',
            placeholder: '订单编号'
          },

          {
            itemType: 'select',
            prop: 'materialCode',
            label: '工序',
            hasSlot: true
          },
          {
            label: 'OK数量',
            itemType: 'input',
            prop: 'okNum',
            placeholder: 'OK数量'
          },
          {
            label: 'NG数量',
            itemType: 'input',
            prop: 'ngNum',
            placeholder: 'NG数量'
          },
          {
            label: '转入数量',
            itemType: 'input',
            prop: 'intoNum',
            disabled: true
          },

          {
            label: '已报工数量',
            itemType: 'input',
            prop: 'workReportNum',
            disabled: true
          }
        ]
      },
      fixtureConfig() {
        return [
          { itemType: 'title', value: '治具信息' },
          {
            label: '治具1',
            prop: 'gaugeCode1',
            itemType: 'input',
            placeholder: '治具1'
          },
          {
            label: '治具2',
            prop: 'gaugeCode2',
            itemType: 'input',
            placeholder: '治具2'
          },
          {
            label: '治具3',
            prop: 'gaugeCode3',
            itemType: 'input',
            placeholder: '治具3'
          },
          {
            label: '治具4',
            prop: 'gaugeCode4',
            itemType: 'input',
            placeholder: '治具4'
          },
          {
            label: '治具5',
            prop: 'gaugeCode5',
            itemType: 'input',
            placeholder: '治具5'
          },
          {
            label: '治具6',
            prop: 'gaugeCode6',
            itemType: 'input',
            placeholder: '治具6'
          },
          {
            label: '治具7',
            prop: 'gaugeCode7',
            itemType: 'input',
            placeholder: '治具7'
          },
          {
            label: '治具8',
            prop: 'gaugeCode8',
            itemType: 'input',
            placeholder: '治具8'
          },
          {
            label: '治具9',
            prop: 'gaugeCode9',
            itemType: 'input',
            placeholder: '治具9'
          },
          {
            label: '治具10',
            prop: 'gaugeCode10',
            itemType: 'input',
            placeholder: '治具10'
          },
          {
            label: '治具11',
            prop: 'gaugeCode11',
            itemType: 'input',
            placeholder: '治具11'
          },
          {
            label: '治具12',
            prop: 'gaugeCode12',
            itemType: 'input',
            placeholder: '治具12'
          }
        ]
      },
      orderConfig() {
        return [
          { itemType: 'title', value: '订单信息' },
          {
            label: '订单数量',
            itemType: 'input',
            prop: 'plannedQuantity',
            placeholder: '订单数量',
            disabled: true
          },
          {
            label: '厂内物料编码',
            itemType: 'input',
            prop: 'materialCode',
            placeholder: '厂内物料编码',
            disabled: true
          }
        ]
      }
    },
    watch: {},
    data() {
      return {
        lastScanStr: undefined,
        isFixtureform: false,
        materialList: [],
        weldFormData: {
          orderId: '',
          materialCode: '',
          okNum: '',
          ngNum: '',
          intoNum: 0,
          workReportNum: 0
        },
        fixtureData: {
          gaugeCode1: '',
          gaugeCode2: '',
          gaugeCode3: '',
          gaugeCode4: '',
          gaugeCode5: '',
          gaugeCode6: '',
          gaugeCode7: '',
          gaugeCode8: '',
          gaugeCode9: '',
          gaugeCode10: '',
          gaugeCode11: '',
          gaugeCode12: ''
        },
        orderFormData: {
          plannedQuantity: '',
          materialCode: ''
        },
        queryFormData: {
          orderId: '',
          status: 1,
          closeStatus: 3,
          machineTypeName: '',
          materialCode: ''
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'orderId', placeholder: '单据编号' },
          {
            itemType: 'select',
            prop: 'status',
            placeholder: '单据状态',
            enum: 'REVIEW_STATUS',
            disabled: true
          },
          {
            itemType: 'select',
            prop: 'closeStatus',
            placeholder: '结案状态',
            enum: 'CLOSE_STATUS',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'machineTypeName',
            placeholder: '机种名称'
          },
          { itemType: 'input', prop: 'materialCode', placeholder: '物料编号' }
        ],
        searchFunction: pageQuery,
        weldRules: {
          orderId: [
            { required: true, message: '订单不能为空', trigger: 'change' }
          ],
          materialCode: [
            { required: true, message: '工序不能为空', trigger: 'change' }
          ],
          okNum: [
            { required: true, message: 'OK数量不能为空', trigger: 'change' }
          ],
          ngNum: [
            { required: true, message: 'NG数量不能为空', trigger: 'change' }
          ]
        },
        tableColumns: [
          { label: '单据编号', prop: 'orderId', width: 80 },
          { label: '母订单编号', prop: 'parentOrderId', width: 120 },
          { label: '凭证时间', prop: 'certificateTime' },
          {
            label: '单据状态',
            prop: 'status',
            enumType: 'REVIEW_STATUS',
            width: 80
          },
          {
            label: '结案状态',
            prop: 'closeStatus',
            enumType: 'CLOSE_STATUS',
            width: 80
          },
          { label: '物料编号', prop: 'materialCode' },
          { label: '工作中心名称', prop: 'workCenterName' },
          { label: '计划数', prop: 'plannedQuantity', width: 80 },
          { label: '机种名称', prop: 'machineTypeName' },
          // {label: '销售订单数量', prop: 'workCenterName'},
          { label: '单位', prop: 'unit', width: 60 },
          { label: '创建时间', prop: 'createTime', width: 80 },
          { label: '创建人', prop: 'createUser', width: 80 }
        ],
        reporting: false,
        startReport: false
      }
    },

    methods: {
      initMaterialList(code) {
        let data = {
          materialCode: code
        }
        getNonScanWorkProcedure(data).then((res) => {
          this.materialList = res.data
        })
      },
      formChange(id) {
        this.weldFormData.workProcedureId = id
        let data = {
          orderId: this.weldFormData.orderId,
          workProcedureId: id
        }
        getSwitchToNum(data).then((res) => {
          this.weldFormData.intoNum = res.data
        })
        getCurrentPassNum(data).then((res) => {
          this.weldFormData.workReportNum = res.data
        })
        this.materialList.forEach((i) => {
          if (i.id == id) {
            if (i.workProcedureName === '激光电焊') {
              return (this.isFixtureform = true)
            } else {
              this.isFixtureform = false
            }
          }
        })
      },

      beginReport() {
        if (!this.weldFormData.orderId) {
          return this.$message.error('选择订单编码!')
        }
        if (!this.weldFormData.materialCode) {
          return this.$message.error('选择工序!')
        }
        if (!this.weldFormData.okNum) {
          return this.$message.error('输入OK数量!')
        }
        if (!this.weldFormData.ngNum) {
          return this.$message.error('输入NG数量!')
        }
        let data = this.weldFormData
        for (let i in this.fixtureData) {
          data['' + i] = this.fixtureData[i]
        }
        report(data).then((res) => {
          this.$message.success('报工成功')
        })
      },

      searchChange(data) {
        this.weldFormData.orderId = data.orderId
        this.orderFormData.materialCode = data.materialCode
        this.orderFormData.plannedQuantity = data.plannedQuantity
        this.initMaterialList(data.materialCode)
      }
    }
  }
</script>

<style scoped></style>
