<template>
  <div class="common-container">
    <custom-form
      ref="newForm"
      label-width="100px"
      :form-config="errorFormConfig"
      :model="errorFormData"
      label-position="right"
      footer-align="center"
    >
      <template v-slot:errorCode>
        <filter-select
          v-model="errorFormData.errorCode"
          :options="errorList"
          option-label="errorReason"
          option-value="errorCode"
        ></filter-select>
      </template>
      <template #footer>
        <span></span>
      </template>
    </custom-form>
  </div>
</template>

<script>
  import { mapGetters } from 'vuex'
  import FilterSelect from '@/components/FilterSelect'
  import { errorList, setUpErrorCode } from '@/api/qualityAssurance/errorCode'
  import scan from '@/utils/scan'

  export default {
    components: { FilterSelect },
    computed: {
      ...mapGetters({
        username: 'user/username'
      }),
      errorFormConfig() {
        return [
          { itemType: 'title', value: '异常编码维护' },

          {
            label: 'Error Code',
            itemType: 'select',
            prop: 'errorCode',
            placeholder: '请选择',
            hasSlot: true
          },
          {
            label: '序列号',
            itemType: 'input',
            prop: 'materialProductionCode',
            placeholder: '请扫码',
            disabled: true
          }
        ]
      }
    },
    data() {
      return {
        errorList: [],
        lastScanStr: undefined,

        errorFormData: {
          materialProductionCode: '',
          errorCode: ''
        }
      }
    },
    watch: {
      'errorFormData.materialProductionCode': {
        immediate: false,
        async handler(newVal) {
          console.log('materialProductionCode:', newVal)
          await this.report()
        }
      }
    },
    mounted() {
      this.initErrorList()
      scan.sub('', [], (str) => {
        if (!this.errorFormData.errorCode) {
          return this.$message({
            type: 'warning',
            dangerouslyUseHTMLString: true,
            message: '<h1>请选择异常编码</h1>'
          })
        }
        if (this.lastScanStr && this.lastScanStr === str) {
          return this.$message({
            type: 'warning',
            dangerouslyUseHTMLString: true,
            message: '<h1>请勿重复扫码</h1>'
          })
        } else {
          this.errorFormData.materialProductionCode = ''
          this.lastScanStr = str
          this.errorFormData.materialProductionCode = str
        }
      })
    },
    methods: {
      initErrorList() {
        errorList().then((res) => {
          this.errorList = res.data
        })
      },

      async report() {
        if (
          !this.errorFormData.materialProductionCode ||
          !this.errorFormData.errorCode
        ) {
          return
        }
        let data = this.errorFormData
        await setUpErrorCode(data).then((res) => {
          this.$message.success(res.data)
        })
        // await weldReport(params).then((res) => {
        //   this.$message.success('报工成功')
        // })
      }
    },
    beforeDestroy() {
      scan.unSub()
    }
  }
</script>

<style scoped></style>
