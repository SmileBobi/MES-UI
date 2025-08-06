<template>
  <div class="common-container">
    <custom-form
      ref="newForm"
      label-width="110px"
      :form-config="newFormConfig"
      :model="newFormData"
      label-position="right"
      footer-align="center"
      :rules="newRules"
    >
      <template v-slot:newPackage>
        <filter-select
          v-model="newFormData.newPackage"
          :options="packageCodeList"
          @change="packageChange"
          option-label="packageCode"
          option-value="packageCode"
          :disabled="startReport"
        ></filter-select>
      </template>
      <template #operationUser>
        <el-input v-model="username" disabled />
      </template>

      <template #footer>
        <el-button :disabled="startReport" @click="beginReport">
          开始扫描产品
        </el-button>
        <el-button :disabled="!startReport" @click="stopReport">
          结束扫描
        </el-button>
      </template>
    </custom-form>
    <custom-form
      ref="oldForm"
      label-width="100px"
      :form-config="oldFormConfig"
      :model="oldFormData"
      label-position="right"
      footer-align="center"
      :rules="oldRules"
    >
      <template #footer>
        <span></span>
      </template>
    </custom-form>
  </div>
</template>

<script>
  import { mapGetters } from 'vuex'
  import FilterSelect from '@/components/FilterSelect'

  import {
    add,
    allPackageCode,
    getRecordsByPackageCode,
    productionCodeQueryReport
  } from '@/api/packageTransfer'
  import scan from '@/utils/scan'
  export default {
    components: { FilterSelect },
    computed: {
      ...mapGetters({
        username: 'user/username'
      }),
      newFormConfig() {
        return [
          { itemType: 'title', value: '箱号转移-批量' },

          {
            label: '新箱号',
            itemType: 'select',
            prop: 'newPackage',
            placeholder: '请选择',
            hasSlot: true
          },
          {
            label: '箱号完成数量',
            itemType: 'input',
            prop: 'accomplishQuantity',
            disabled: true
          },
          {
            label: '满箱数',
            itemType: 'select',
            prop: 'packageCapacity',
            disabled: true
          }
        ]
      },
      oldFormConfig() {
        return [
          {
            label: '序列号',
            itemType: 'input',
            prop: 'productionCode',
            placeholder: '请扫码',
            disabled: true
          },
          {
            label: '原箱号',
            itemType: 'input',
            prop: 'oldPackage',
            disabled: true
          },
          {
            label: '订单号',
            itemType: 'input',
            prop: 'orderId',
            disabled: true
          },
          {
            label: '原料号',
            itemType: 'input',
            prop: 'oldMaterialCode',
            disabled: true
          },
          {
            label: '新料号',
            itemType: 'input',
            prop: 'newMaterialCode',
            disabled: true
          }
        ]
      }
    },
    data() {
      return {
        lastScanStr: undefined,
        packageCodeList: [],
        newFormData: {
          newPackage: '',
          packageCapacity: '',
          accomplishQuantity: ''
        },
        oldFormData: {
          productionCode: '',
          newMaterialCode: '',
          oldMaterialCode: '',
          orderId: '',
          oldPackage: ''
        },
        startReport: false,
        newRules: {
          newPackage: [
            { required: true, message: '新箱号不能为空', trigger: 'blur' }
          ],
          accomplishQuantity: [
            { required: true, message: '箱号完成数量不能为空', trigger: 'blur' }
          ],
          packageCapacity: [
            { required: true, message: '满箱数不能为空', trigger: 'blur' }
          ]
        },
        oldRules: {
          productionCode: [
            { required: true, message: '序列号不能为空', trigger: 'blur' }
          ],
          newMaterialCode: [
            { required: true, message: '新料号不能为空', trigger: 'blur' }
          ],
          oldMaterialCode: [
            { required: true, message: '原料号不能为空', trigger: 'blur' }
          ],
          orderId: [
            { required: true, message: '订单号不能为空', trigger: 'blur' }
          ],
          oldPackage: [
            { required: true, message: '原箱号不能为空', trigger: 'blur' }
          ]
        }
      }
    },
    watch: {
      'oldFormData.productionCode': {
        immediate: false,
        async handler(newVal) {
          console.log('productionCode:', newVal)
          await this.getProductionCodeQueryReport(newVal)
        }
      }
    },
    mounted() {
      this.getAllPackageCode()
      scan.sub('', [], (str) => {
        if (this.lastScanStr && this.lastScanStr === str) {
          this.$message({
            type: 'warning',
            dangerouslyUseHTMLString: true,
            message: '<h1>请勿重复扫码</h1>'
          })
        } else {
          this.oldFormData.productionCode = ''
          this.lastScanStr = str
          this.oldFormData.productionCode = str
        }
      })
    },
    methods: {
      getAllPackageCode() {
        allPackageCode().then((res) => {
          this.packageCodeList = res.data
        })
      },
      packageChange() {
        let data = {
          packageCode: this.newFormData.newPackage
        }
        getRecordsByPackageCode(data).then((res) => {
          console.log(res)
          this.newFormData.packageCapacity = res.data.packageCapacity
          this.newFormData.accomplishQuantity = res.data.accomplishQuantity
          this.oldFormData.newMaterialCode = res.data.materialCode
        })
      },
      async getProductionCodeQueryReport(materialProductionCode) {
        if (!materialProductionCode) {
          return
        }
        let params = {
          productionCode: materialProductionCode
        }
        await productionCodeQueryReport(params).then((res) => {
          if (res.data !== null) {
            this.oldFormData.orderId = res.data.orderId
            this.oldFormData.oldMaterialCode = res.data.materialCode
            this.oldFormData.oldPackage = res.data.packageCode
            this.$refs['oldForm'].validate((valid) => {
              if (valid) {
                this.report()
              } else {
                return false
              }
            })
          } else {
            this.$message.error(
              '产品序列号' +
                this.addFormData.materialProductionCode +
                '报工信息为空！'
            )
          }
        })
      },
      stopReport() {
        this.$confirm('确定结束扫描吗？', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        })
          .then(() => {
            this.startReport = !this.startReport
            this.resetData()
          })
          .catch(() => {})
      },
      beginReport() {
        this.$refs['newForm'].validate((valid) => {
          if (valid) {
            this.startReport = !this.startReport
          } else {
            return false
          }
        })
      },

      report() {
        let params = {
          materialProductionCode: this.oldFormData.productionCode,
          oldMaterialCode: this.oldFormData.oldMaterialCode,
          newPackage: this.newFormData.newPackage,
          oldPackage: this.oldFormData.oldPackage,
          orderId: this.oldFormData.orderId,
          newMaterialCode: this.oldFormData.newMaterialCode,
          packageCapacity: this.newFormData.packageCapacity,
          accomplishQuantity: this.newFormData.accomplishQuantity
        }
        add(params).then((res) => {
          this.$message.success('转移成功')
          this.newFormData.accomplishQuantity = res.data
        })
      },
      resetData() {
        this.$refs.oldForm.$refs.customForm.resetFields()
        this.$refs.newForm.$refs.customForm.resetFields()
        this.lastScanStr = undefined
        // this.oldFormData.orderId = ''
        // this.oldFormData.oldMaterialCode = ''
        // this.oldFormData.oldPackage = ''
        // this.oldFormData.productionCode = ''
      }
    }
  }
</script>

<style scoped></style>
