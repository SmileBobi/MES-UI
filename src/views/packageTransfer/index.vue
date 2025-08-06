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
      :update-form-config="updateFormConfig"
      :update-form-rules="updateFormRules"
      :update-function="isEdit ? editFunction : ''"
      :details-form-config="detailsFormConfig"
      curdFormLabelWidth="120px"
      :addFormColumn="2"
      :update-form-column="2"
      dialogWidth="850px"
      :header-action="false"
      :checkbox="true"
      @onSelect="checkboxSelect"
      :add-form-slots="addFormSlots"
      :edit-form-slots="updateFormSlots"
      @operationChange="operationChange"
    >
      <template v-slot:materialProductionCode="scope">
        <el-input
          v-if="operation === 'add'"
          v-model="addFormData.materialProductionCode"
          @change="materialProductionCodeChange"
        ></el-input>
        <el-input
          v-if="operation === 'update'"
          v-model="scope.form.materialProductionCode"
          @change="
            materialProductionCodeChange(scope.form.materialProductionCode)
          "
        ></el-input>
      </template>
      <template v-slot:newPackage="scope">
        <filter-select
          v-model="addFormData.newPackage"
          v-if="operation === 'add'"
          :options="packageCodeList"
          @change="packageChange"
          option-label="packageCode"
          option-value="packageCode"
        ></filter-select>
        <filter-select
          v-model="scope.form.newPackage"
          :options="packageCodeList"
          v-if="operation === 'update'"
          @change="packageChange"
          option-label="packageCode"
          option-value="packageCode"
        ></filter-select>
      </template>
      <template #more-actions>
        <el-button @click="onTransfer">批量转移</el-button>
        <!-- <batch-handler
          :batch-handle-fun="batchHandleFun"
          :selected-data="selected"
          :is-review="true"
          :isAgainstReview="false"
          identifying="transferCode"
          @curdQuery="curdQuery"
        ></batch-handler> -->
      </template>
      <template #more-operations="scope">
        <el-button
          @click.native.stop="packageTransferDelFun(scope.row)"
          v-permissions="'PackageTransferDelBtn'"
        >
          删除
        </el-button>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import {
    pageQuery,
    add,
    edit,
    del,
    allPackageCode,
    getRecordsByPackageCode,
    productionCodeQueryReport,
    batchHandle
  } from '@/api/packageTransfer'
  import FilterSelect from '@/components/FilterSelect'
  import store from '@/store'
  export default {
    name: 'PackageTransfer',
    components: { FilterSelect },
    data() {
      return {
        batchHandleFun: batchHandle,
        addFormSlots: [
          {
            slotName: 'materialProductionCode',
            curdSlotName: 'materialProductionCode'
          },
          {
            slotName: 'newPackage',
            curdSlotName: 'newPackage'
          }
        ],
        updateFormSlots: [
          {
            slotName: 'materialProductionCode',
            curdSlotName: 'materialProductionCode'
          },
          {
            slotName: 'newPackage',
            curdSlotName: 'newPackage'
          }
        ],
        operation: '',
        packageCodeList: [],
        selected: [],
        pageQueryFunction: pageQuery,
        addFunction: add,
        editFunction: edit,
        showGaugeRecord: false,
        queryFormData: {
          transferCode: '',
          materialProductionCode: '',
          newMaterialCode: '',
          newPackage: '',
          oldPackage: '',
          // status: null,
          createTimeInterval: [],
          createNickname: ''
        },
        tableColumns: [
          { label: '单据编号', prop: 'transferCode', width: 120 },
          { label: '产品序列号', prop: 'materialProductionCode', width: 180 },
          { label: '料号编码', prop: 'oldMaterialCode', width: 150 },
          { label: '原箱号编码', prop: 'oldPackage' },
          { label: '新箱号编码', prop: 'newPackage' },
          // { label: '状态', prop: 'statusDesc', width: 80 },
          { label: '转移时间', prop: 'createTime', width: 160 },
          { label: '创建人', prop: 'createUserName', width: 100 }
        ],
        addFormData: {
          materialProductionCode: '',
          oldMaterialCode: '',
          newPackage: '',
          oldPackage: '',
          orderId: '',
          newMaterialCode: '',
          packageCapacity: 0,
          accomplishQuantity: 0
        },
        addFormRules: {
          materialProductionCode: [
            { required: true, message: '产品序列号不能为空', trigger: 'blur' }
          ],
          oldMaterialCode: [
            { required: true, message: '料号不能为空', trigger: 'blur' }
          ],
          newMaterialCode: [
            { required: true, message: '新料号不能为空', trigger: 'blur' }
          ],
          newPackage: [
            { required: true, message: '新箱号编码不能为空', trigger: 'blur' }
          ],
          oldPackage: [
            { required: true, message: '旧编码不能为空', trigger: 'blur' }
          ],
          orderId: [
            { required: true, message: '订单不能为空', trigger: 'blur' }
          ]
        },
        updateFormRules: {
          materialProductionCode: [
            { required: true, message: '产品序列号不能为空', trigger: 'blur' }
          ],
          oldMaterialCode: [
            { required: true, message: '料号不能为空', trigger: 'blur' }
          ],
          newMaterialCode: [
            { required: true, message: '新料号不能为空', trigger: 'blur' }
          ],
          newPackage: [
            { required: true, message: '新箱号编码不能为空', trigger: 'blur' }
          ],
          oldPackage: [
            { required: true, message: '旧编码不能为空', trigger: 'blur' }
          ],
          orderId: [
            { required: true, message: '订单不能为空', trigger: 'blur' }
          ]
        },
        isEdit: null
      }
    },
    computed: {
      addFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'materialProductionCode',
            label: '产品序列号',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'oldPackage',
            label: '原箱号',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'orderId',
            label: '订单编号',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'oldMaterialCode',
            label: '原料号',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'newPackage',
            label: '新箱号',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'newMaterialCode',
            label: '新箱号料号',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'packageCapacity',
            label: '箱号容量',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'accomplishQuantity',
            label: '箱号完成数量',
            disabled: true
          }
        ]
      },
      updateFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'materialProductionCode',
            label: '产品序列号',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'oldPackage',
            label: '原箱号',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'orderId',
            label: '订单编号',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'oldMaterialCode',
            label: '原料号',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'newPackage',
            label: '新料号',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'newMaterialCode',
            label: '新箱号料号',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'packageCapacity',
            label: '箱号容量',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'accomplishQuantity',
            label: '箱号完成数量',
            disabled: true
          },
          {
            itemType: 'select',
            prop: 'status',
            label: '单据状态',
            enum: 'REVIEW_STATUS',
            disabled: true
          }
        ]
      },
      detailsFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'materialProductionCode',
            label: '产品序列号'
          },
          { itemType: 'input', prop: 'oldPackage', label: '原箱号' },
          { itemType: 'input', prop: 'orderId', label: '订单编号' },
          { itemType: 'input', prop: 'oldMaterialCode', label: '料号' },
          { itemType: 'input', prop: 'newPackage', label: '新箱号' },
          { itemType: 'input', prop: 'newMaterialCode', label: '新箱号料号' },
          { itemType: 'input', prop: 'packageCapacity', label: '箱号容量' },
          {
            itemType: 'input',
            prop: 'accomplishQuantity',
            label: '箱号完成数量'
          }
          // {
          //   itemType: 'select',
          //   prop: 'status',
          //   label: '单据状态',
          //   enum: 'REVIEW_STATUS',
          //   disabled: true
          // }
        ]
      },
      queryFormConfig() {
        return [
          { itemType: 'input', prop: 'transferCode', placeholder: '单据编号' },
          {
            itemType: 'input',
            prop: 'materialProductionCode',
            placeholder: '产品序列号'
          },
          { itemType: 'input', prop: 'newMaterialCode', placeholder: '料号' },
          { itemType: 'input', prop: 'newPackage', placeholder: '新箱号' },
          { itemType: 'input', prop: 'oldPackage', placeholder: '旧箱号' },
          // {
          //   itemType: 'select',
          //   prop: 'status',
          //   placeholder: '单据状态',
          //   enum: 'REVIEW_STATUS'
          // },
          { itemType: 'input', prop: 'createNickname', placeholder: '负责人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ]
      }
    },
    mounted() {
      const permissions = store.getters['user/permissions']
      this.isEdit =
        permissions.indexOf('PackageTransferEditBtn') > -1 ? true : false
      this.getAllPackageCode()
    },
    methods: {
      packageTransferDelFun(data) {
        this.$confirm('是否删除该条数据', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            let param = {
              transferCode: data.transferCode
            }
            del(param).then((res) => {
              if (res && res.success) {
                this.$refs['pageRef'].query(this.queryFormData)
                this.$message({
                  type: 'success',
                  message: '操作成功!'
                })
              }
            })
          })
          .catch(() => {
            this.$message({
              type: 'info',
              message: '已取消操作'
            })
          })
      },
      operationChange(operation) {
        this.operation = operation
        console.log('operation:', operation)
      },
      getProductionCodeQueryReport(materialProductionCode) {
        let params = {
          productionCode: materialProductionCode
        }
        productionCodeQueryReport(params).then((res) => {
          console.log('reportInfo:', res.data)
          if (res.data !== null) {
            this.addFormData.orderId = res.data.orderId
            this.addFormData.oldMaterialCode = res.data.materialCode
            this.addFormData.oldPackage = res.data.packageCode
          } else {
            this.$message.error(
              '产品序列号' +
                this.addFormData.materialProductionCode +
                '报工信息为空！'
            )
          }
        })
      },
      materialProductionCodeChange(materialProductionCode) {
        let code =
          this.operation === 'add'
            ? this.addFormData.materialProductionCode
            : materialProductionCode
        console.log('current materialProductionCode:', code)
        if (code !== '') {
          this.getProductionCodeQueryReport(code)
        }
      },

      packageChange() {
        console.log('current:', this.addFormData.newPackage)
        console.log('operation:', this.$refs.pageRef.operation)
        let operation = this.$refs.pageRef.operation
        if (operation === 'add' || operation === 'update') {
          this.queryPackageRecords(this.addFormData.newPackage, operation)
        }
      },
      queryPackageRecords(packageCode, operation) {
        let params = {
          packageCode: packageCode
        }
        getRecordsByPackageCode(params).then((res) => {
          console.log('records:', res)
          if (res.data !== null) {
            if (operation === 'add') {
              this.addFormData.packageCapacity = res.data.packageCapacity
              this.addFormData.accomplishQuantity = res.data.accomplishQuantity
              this.addFormData.newMaterialCode = res.data.materialCode
            }
          }
        })
      },
      getAllPackageCode() {
        allPackageCode().then((res) => {
          this.packageCodeList = res.data
        })
      },
      curdQuery() {
        this.$refs.pageRef.query()
      },
      checkboxSelect(data) {
        this.selected = data
      },
      // updateIsClick: function (val) {
      //   let element = this.$enum.getEnumList('REVIEW_STATUS')
      //   return element && element[0].value === val.status
      // },

      onTransfer() {
        this.$router.push({
          path: 'transfer'
        })
      }
    }
  }
</script>

<style scoped></style>
