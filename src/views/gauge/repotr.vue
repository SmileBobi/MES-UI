<template>
  <div class="common-container">
    <custom-form
      ref="weldForm"
      label-width="100px"
      :form-config="weldFormConfig"
      :model="weldFormData"
      label-position="right"
      footer-align="center"
      :rules="formRule"
    >
      <template #category>
        <filter-select
          v-model="weldFormData.category"
          :options="categoryList"
          option-label="label"
          option-value="value"
          @change="initSelect"
        ></filter-select>
      </template>
      <template #identifyingList>
        <filter-select
          v-model="weldFormData.identifyingList"
          :options="gaugeList"
          option-label="label"
          option-value="value"
          multiple
          filterable
          :reserveKeyword="true"
          ref="searchSelect"
        ></filter-select>
      </template>
      <template #footer>
        <el-button @click="report">提交</el-button>
      </template>
    </custom-form>
  </div>
</template>
<script>
  import { listNoReportGauge, batchHandleUseCountNew } from '@/api/gauge'
  import FilterSelect from '@/components/FilterSelect'
  export default {
    components: { FilterSelect },
    computed: {
      weldFormConfig() {
        return [
          { itemType: 'title', value: '治具报工' },
          {
            label: '模治具类型',
            itemType: 'input',
            prop: 'category',
            hasSlot: true
          },
          {
            label: '治具编码',
            itemType: 'input',
            prop: 'identifyingList',
            hasSlot: true
          },
          {
            label: '报工数量',
            itemType: 'input',
            prop: 'useCount',
            placeholder: '报工数量'
          }
        ]
      }
    },
    data() {
      return {
        weldFormData: {
          category: '',
          identifyingList: [],
          useCount: ''
        },
        categoryList: [
          { label: '治具', value: '1' },
          { label: '模具', value: '2' }
        ],
        gaugeList: [],
        formRule: {
          category: [
            { required: true, message: '模治具类型不能为空', trigger: 'change' }
          ],
          identifyingList: [
            { required: true, message: '治具编码不能为空', trigger: 'change' }
          ],
          useCount: [
            { required: true, message: '报工数量不能为空', trigger: 'change' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^(0+)|[^\d]+/
                let numRe = new RegExp(numReg)
                if (numRe.test(value)) {
                  callback(new Error('报工数量只能输入正整数'))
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
      initSelect() {
        this.weldFormData.identifyingList = []
        let data = {
          category: this.weldFormData.category
        }
        listNoReportGauge(data).then((res) => {
          this.gaugeList = res.data.map((item) => {
            return {
              label: item.gaugeCode,
              value: item.gaugeCode
            }
          })
        })
      },
      report() {
        console.log(this.weldFormData)
        batchHandleUseCountNew(this.weldFormData).then((res) => {
          this.$message.success('报工成功')
          this.weldFormData = {
            identifyingList: [],
            useCount: ''
          }
        })
      }
    }
  }
</script>
