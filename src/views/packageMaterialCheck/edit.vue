<template>
  <div class="common-container">
    <custom-form
      :form-config="formConfig"
      :rules="formRule"
      :model="checkData"
      label-width="100px"
      label-position="right"
      footer-align="center"
      :column="4"
      ref="form"
    >
      <template #orderId>
        <el-input ref="orderId" v-model="checkData.orderId" disabled />
      </template>
      <template #materialCode>
        <el-input
          ref="materialCode"
          v-model="checkData.materialCode"
          disabled
        />
      </template>
      <template #customId>
        <el-input ref="customId" v-model="checkData.customId" disabled />
      </template>
      <template #customMaterialCode>
        <el-input
          ref="customMaterialCode"
          v-model="checkData.customMaterialCode"
          disabled
        />
      </template>
      <template #createUser>
        <el-input v-model="createUser" disabled />
      </template>
      <template #serialNumber>
        <el-input
          id="scanInputSerialNumber"
          ref="serialNumber"
          v-model="checkData.serialNumber"
        />
      </template>
      <template #innerBoxLabel>
        <el-input
          id="scanInputInnerBoxLabel"
          ref="innerBoxLabel"
          v-model="checkData.innerBoxLabel"
        />
      </template>
      <template #outerBoxLabel>
        <el-input
          id="scanInputOuterBoxLabel"
          ref="outerBoxLabel"
          v-model="checkData.outerBoxLabel"
        />
      </template>
      <template #footer>
        <el-button @click="check">开始校验</el-button>
      </template>
    </custom-form>
  </div>
</template>

<script>
  import scan from '@/utils/scan'
  import {
    add,
    getCustomDetail,
    getOrderDetail
  } from '@/api/packageMaterialCheck'
  import { mapGetters } from 'vuex'

  export default {
    name: 'packageMaterialCheckEdit',
    data() {
      return {
        checkData: {
          orderId: '',
          materialCode: '',
          customId: '',
          customMaterialCode: '',
          createUser: '',
          serialNumber: '',
          innerBoxLabel: '',
          outerBoxLabel: ''
        }
      }
    },
    computed: {
      ...mapGetters({
        createUser: 'user/username'
      }),
      formConfig() {
        return [
          { itemType: 'title', value: '物料箱号检验' },
          {
            itemType: 'input',
            prop: 'orderId',
            label: '订单编号',
            hasSlot: true,
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'materialCode',
            label: '厂内料号',
            hasSlot: true,
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'customId',
            label: '客户编码',
            hasSlot: true,
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'customMaterialCode',
            label: '客户物料编码',
            hasSlot: true,
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'createUser',
            label: '操作人员',
            hasSlot: true,
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'serialNumber',
            label: '序列号',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'innerBoxLabel',
            label: '内箱标签',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'outerBoxLabel',
            label: '外箱标签',
            hasSlot: true
          }
        ]
      },
      formRule() {
        return {
          serialNumber: [
            { required: true, message: '序列号不能为空', trigger: 'blur' }
          ],
          innerBoxLabel: [
            { required: true, message: '内箱标签不能为空', trigger: 'blur' }
          ],
          outerBoxLabel: [
            { required: true, message: '外箱标签不能为空', trigger: 'blur' }
          ]
        }
      }
    },
    methods: {
      check() {
        let params = {
          orderId: this.checkData.orderId,
          materialCode: this.checkData.materialCode,
          customId: this.checkData.customId,
          customMaterialCode: this.checkData.customMaterialCode,
          createUser: this.createUser,
          serialNumber: this.checkData.serialNumber,
          innerBoxLabel: this.checkData.innerBoxLabel,
          outerBoxLabel: this.checkData.outerBoxLabel,
          validationResult: 'success'
        }
        add(params)
          .then((res) => {
            this.$message.success('校验成功')
            this.reset()
            this.$refs.serialNumber.focus()
            this.scanInputSerialNumber()
          })
          .finally((res) => {
            this.reset()
            this.$refs.serialNumber.focus()
            this.scanInputSerialNumber()
          })
      },
      reset() {
        this.checkData.orderId = ''
        this.checkData.materialCode = ''
        this.checkData.customId = ''
        this.checkData.customMaterialCode = ''
        this.checkData.serialNumber = ''
        this.checkData.innerBoxLabel = ''
        this.checkData.outerBoxLabel = ''
      },
      scanInputSerialNumber() {
        scan.sub('scanInputSerialNumber', [], (str) => {
          const ruleYK = /^YK.*/gi
          const rulePYK = /^PYK.*/gi
          const ruleH1 = /^H1.*/gi
          const ruleH2 = /^H2.*/gi
          const ruleNL = /^NL.*/gi
          if (
            ruleYK.test(str) ||
            rulePYK.test(str) ||
            ruleH1.test(str) ||
            ruleH2.test(str) ||
            ruleNL.test(str)
          ) {
            this.checkData.serialNumber = str
            let params = {
              serialNumber: str
            }
            getOrderDetail(params).then((res) => {
              if (res.data) {
                this.checkData.orderId = res.data.orderId
                this.checkData.materialCode = res.data.materialCode
              } else {
                this.$message.error('该序列号包装未过站，请检查！')
                this.reset()
                this.$refs.serialNumber.focus()
                this.scanInputSerialNumber()
              }
            })
            this.$refs.innerBoxLabel.focus()
            this.scanInputInnerBoxLabel()
          } else {
            this.$message.error('请扫描物料二维码！')
            this.checkData.serialNumber = ''
            this.$refs.serialNumber.focus()
          }
        })
      },
      scanInputInnerBoxLabel() {
        scan.sub('scanInputInnerBoxLabel', [], (str) => {
          this.checkData.innerBoxLabel = str
          let params = {
            printNumber: str
          }
          getCustomDetail(params).then((res) => {
            if (res.data) {
              this.checkData.customId = res.data.customId
              this.checkData.customMaterialCode = res.data.customMaterialNumber
            }
          })
          this.$refs.outerBoxLabel.focus()
          this.scanInputOuterBoxLabel()
        })
      },
      scanInputOuterBoxLabel() {
        scan.sub('scanInputOuterBoxLabel', [], (str) => {
          this.checkData.outerBoxLabel = str
          this.$refs.form.validate((valid) => {
            if (valid) {
              this.check()
            }
          })
          this.reset()
          this.$refs.serialNumber.focus()
          this.scanInputSerialNumber()
        })
      }
    },
    mounted() {
      // 页面加载时光标自动定位到序列号输入框内
      this.$refs.serialNumber.focus()
      this.scanInputSerialNumber()
    },
    beforeDestroy() {
      scan.unSub()
    }
  }
</script>

<style scoped></style>
