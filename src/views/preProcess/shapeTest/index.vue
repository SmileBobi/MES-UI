<template>
  <div class="common-container">
    <custom-form
      ref="weldForm"
      label-width="120px"
      :form-config="ospFormConfig"
      :rules="ospRules"
      :model="ospFormData"
      label-position="right"
      footer-align="center"
    >
      <template slot="orderId" slot-scope="scope">
        <input-search
          v-model="ospFormData.orderId"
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
      <template #createUser>
        <el-input v-model="username" disabled />
      </template>
      <template #equipmentId>
        <el-input
          v-model="ospFormData.equipmentId"
          @change="equipmentIdChange()"
          placeholder="请扫码"
          :disabled="startReport"
        />
      </template>
      <template #gaugeCode>
        <filter-select
          v-model="ospFormData.gaugeCode"
          :options="gaugeCodeList"
          option-label="gaugeCode"
          option-value="gaugeCode"
          :disabled="startReport"
        ></filter-select>
      </template>
      <template #filmTurnoverLabel>
        <el-input
          :disabled="startReport"
          v-model="ospFormData.filmTurnoverLabel"
          @change="labelChange(ospFormData.filmTurnoverLabel, '1')"
          placeholder="请扫码"
        />
      </template>

      <template #footer>
        <el-button :disabled="startReport" @click="beginReport">
          开始报工
        </el-button>
        <el-button @click="production()" :disabled="!startReport">
          生产报工
        </el-button>
        <el-button @click="replace()" :disabled="!startReport">
          更换标签
        </el-button>
        <el-button :disabled="!startReport" @click="stopReport">
          结束报工
        </el-button>
      </template>
    </custom-form>
    <!-- 生产报工 -->
    <el-dialog
      title="生产报工"
      :visible.sync="dialogVisibleReport"
      @close="dialogVisibleReport = false"
      width="40%"
    >
      <el-form :model="dataEntities" ref="dataEntitie" label-width="100px">
        <el-form-item
          v-for="(item, index) in dataEntities.arr"
          :label="'Cu' + item.cuType + ' OK数'"
          :key="item.index"
          :prop="'arr[' + index + '].turnoverNum'"
          :rules="dataEntitieRules.turnoverNum"
        >
          <el-input v-model.number="item.turnoverNum"></el-input>
        </el-form-item>
      </el-form>
      <span
        slot="footer"
        class="dialog-footer"
        style="display: flex; justify-content: flex-end"
      >
        <el-button @click="dialogVisibleReport = false">取 消</el-button>
        <!-- <el-button @click="onReportBatch()" type="primary">确 认</el-button> -->
        <FeedingPrinter
          ref="printer"
          :print-type="printType"
          :print-data="printData"
          :editPrintNumToDefalut="printNum"
          @before-print="shapeTestPrint"
        />
      </span>
    </el-dialog>

    <!-- 更换标签 -->
    <el-dialog
      title="更换标签"
      :visible.sync="dialogVisibleBatch"
      @close="dialogVisibleBatch = false"
      width="40%"
    >
      <custom-form
        label-width="120px"
        :footer="false"
        :form-config="replaceFormConfig"
        :model="replaceFormData"
        :rules="replaceRules"
        :column="1"
        ref="replace"
      >
        <template #replaceLabel>
          <el-input
            v-model="replaceFormData.replaceLabel"
            @change="labelChange(replaceFormData.replaceLabel, '2')"
            placeholder="请扫码"
          />
        </template>
      </custom-form>
      <span
        slot="footer"
        class="dialog-footer"
        style="display: flex; justify-content: flex-end"
      >
        <el-button @click="dialogVisibleBatch = false">取 消</el-button>
        <el-button @click="onEditBatch()" type="primary">确 认</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import FeedingPrinter from '@/components/Printer/stickFilmPrinter'
  import { pageQuery } from '@/api/productOrder'
  import { getMaterialByCode } from '@/api/tcoRetrospect/feeding/feeding'
  import { mapGetters } from 'vuex'
  import { getListByMaterialCode } from '@/api/preProcess/materialMould'
  import { getOutInfoByMachineId } from '@/api/equipment'
  import FilterSelect from '@/components/FilterSelect'
  import { check, report } from '@/api/preProcess/shapeTest'

  export default {
    components: { FilterSelect, FeedingPrinter },
    computed: {
      ...mapGetters({
        username: 'user/username'
      }),
      ospFormConfig() {
        return [
          { itemType: 'title', value: '外形检验' },
          {
            label: '订单编号',
            hasSlot: true,
            prop: 'orderId',
            placeholder: '订单编号',
            disabled: this.startReport
          },
          {
            label: '料号',
            itemType: 'input',
            prop: 'materialCode',
            placeholder: '料号',
            disabled: true
          },
          {
            label: '操作人员',
            itemType: 'input',
            prop: 'createUser',
            hasSlot: true
          },
          {
            label: '设备编号',
            itemType: 'input',
            prop: 'equipmentId',
            placeholder: '请扫码',
            hasSlot: true
          },
          {
            label: '产线名称',
            itemType: 'input',
            prop: 'productionLine',
            disabled: true
          },
          {
            label: '模具编号',
            itemType: 'select',
            prop: 'gaugeCode',
            hasSlot: true
          },

          {
            label: '贴膜周转标签',
            itemType: 'input',
            prop: 'filmTurnoverLabel',
            placeholder: '请扫码',
            hasSlot: true
          }
        ]
      },

      replaceFormConfig() {
        return [
          {
            label: '当前标签',
            itemType: 'input',
            prop: 'currentLabel',
            disabled: true
          },
          {
            label: '替换标签',
            itemType: 'input',
            prop: 'replaceLabel',
            placeholder: '请扫码',
            hasSlot: true
          }
        ]
      },
      printType() {
        return 'shapeTest'
      },
      printData() {
        return {}
      }
    },
    data() {
      return {
        printTitle: '冲外形检验',
        printNum: 1,
        gaugeCodeList: [],
        lastScanStr: undefined,
        ospFormData: {
          orderId: '',
          equipmentId: '',
          materialCode: '',
          productionLine: '',
          gaugeCode: '',
          filmTurnoverLabel: ''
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
        successReportId: '',
        ospRules: {
          orderId: [
            { required: true, message: '订单不能为空', trigger: 'change' }
          ],
          equipmentId: [
            { required: true, message: '设备编号不能为空', trigger: 'change' }
          ],
          gaugeCode: [
            { required: true, message: '模具编号不能为空', trigger: 'change' }
          ],
          productionLine: [
            { required: true, message: '产线名称不能为空', trigger: 'change' }
          ],
          filmTurnoverLabel: [
            {
              required: true,
              message: '贴膜周转标签不能为空',
              trigger: 'change'
            }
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
          { label: '单位', prop: 'unit', width: 60 },
          { label: '创建时间', prop: 'createTime', width: 80 },
          { label: '创建人', prop: 'createUser', width: 80 }
        ],
        startReport: false,
        replaceFormData: {
          currentLabel: '',
          replaceLabel: ''
        },
        replaceRules: {
          replaceLabel: [
            { required: true, message: '替换标签不能为空', trigger: 'change' }
          ]
        },
        dialogVisibleBatch: false,
        dialogVisibleReport: false,
        dataEntities: {
          arr: [{}]
        },
        dataEntitieRules: {
          turnoverNum: [
            { required: true, message: 'OK数不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value <= 0) {
                  callback(
                    new Error('OK数不能为空为大于0的整数，不可输入非数字')
                  )
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ]
        }
      }
    },

    methods: {
      labelChange(label, i) {
        if (i == 2) {
          if (
            this.replaceFormData.currentLabel ==
            this.replaceFormData.replaceLabel
          ) {
            this.$message.error('新标签不能与当前标签相同')
            return
          }
        }
        var type = i
        if (
          this.ospFormData.filmTurnoverLabel ||
          this.replaceFormData.replaceLabel
        ) {
          let data = {
            filmTurnoverLabel: label,
            materialCode: this.ospFormData.materialCode,
            orderId: this.ospFormData.orderId,
            gaugeCode: this.ospFormData.gaugeCode,
            equipmentId: this.ospFormData.equipmentId,
            createUser: this.username
          }
          check(data)
            .then((res) => {})
            .catch((err) => {
              if (type == '1') {
                this.ospFormData.filmTurnoverLabel = ''
              } else {
                this.replaceFormData.replaceLabel = ''
              }
            })
        }
      },
      production() {
        this.dialogVisibleReport = true
      },
      async shapeTestPrint(printDataList) {
        await this.$refs['dataEntitie'].validate((valid) => {
          if (valid) {
            let data = {
              filmTurnoverLabel: this.ospFormData.filmTurnoverLabel,
              materialCode: this.ospFormData.materialCode,
              orderId: this.ospFormData.orderId,
              gaugeCode: this.ospFormData.gaugeCode,
              equipmentId: this.ospFormData.equipmentId,
              productionLineId: this.ospFormData.productionLine,
              createUser: this.username,
              dataEntities: this.dataEntities.arr
            }
            report(data).then((res) => {
              this.$message.success('报工成功')
              for (let i = 0; i < res.data.length; i++) {
                printDataList[i] = res.data[i]
              }
              for (let i = 0; i < this.dataEntities.arr.length; i++) {
                this.dataEntities.arr[i].turnoverNum = ''
              }
              this.dialogVisibleReport = false
            })
          } else {
            return false
          }
        })
      },
      replace() {
        this.dialogVisibleBatch = true
        this.replaceFormData.currentLabel = this.ospFormData.filmTurnoverLabel
        this.replaceFormData.replaceLabel = ''
      },
      stopReport() {
        this.$confirm('确定结束报工吗？', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        })
          .then(() => {
            this.startReport = false
          })
          .catch(() => {})
      },
      beginReport() {
        this.$refs['weldForm'].validate((valid) => {
          if (valid) {
            this.startReport = true
          } else {
            return false
          }
        })
      },

      resetData() {
        this.$refs.weldForm.$refs.customForm.resetFields()
        this.lastScanStr = undefined
        this.reporting = false
      },
      searchChange(data) {
        this.ospFormData.orderId = data.orderId
        this.ospFormData.materialCode = data.materialCode
        this.ospFormData.planQuantity = data.plannedQuantity
        let obj = {
          materialCode: data.materialCode
        }
        getMaterialByCode(obj).then((res) => {
          console.log(res)
          this.dataEntities.arr = []
          for (let i = 0; i < res.data.cuNum; i++) {
            this.dataEntities.arr.push({
              cuType: i + 1,
              turnoverNum: ''
            })
          }
          console.log(this.dataEntities.arr)
        })
        this.initMaterialCode(data.materialCode)
      },
      initMaterialCode(code) {
        let data = {
          materialCode: code,
          gaugeCode: ''
        }
        getListByMaterialCode(data).then((res) => {
          console.log(res)
          this.gaugeCodeList = res.data
        })
      },
      equipmentIdChange() {
        let data = {
          equipmentId: this.ospFormData.equipmentId
        }
        getOutInfoByMachineId(data).then((res) => {
          if (res.data) {
            this.ospFormData.productionLine = res.data.productionLineName
          } else {
            this.$message.erroe('该设备号未找到相关信息')
          }
        })
      },
      onEditBatch() {
        this.$refs['weldForm'].validate((valid) => {
          if (valid) {
            this.$message.success('更换成功')
            this.dialogVisibleBatch = false
            this.ospFormData.filmTurnoverLabel =
              this.replaceFormData.replaceLabel
            this.replaceFormData.replaceLabel = ''
          } else {
            return false
          }
        })
      },
      emptyCode() {
        this.ospFormData.abrasivesCode = ''
        this.lastScanStr = undefined
      }
    }
  }
</script>

<style scoped></style>
