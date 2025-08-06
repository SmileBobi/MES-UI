<template>
  <el-form
    ref="customForm"
    class="custom-form"
    :model="model"
    :rules="rules"
    :label-position="labelPosition"
    :label-width="labelWidth"
    :size="size"
    :disabled="disabled"
    @keydown.native.enter="submit"
  >
    <el-form-item
      v-for="(item, index) in currentFormConfig"
      :key="'form-item' + index"
      :v-bind="{ ...item }"
      :label="item.label"
      :label-width="
        item.labelWidth || item.itemType === 'title' ? '0' : labelWidth
      "
      :prop="item.prop"
      :class="
        item.itemType === `title`
          ? `el-col-24`
          : (item.span && 'el-col-' + colSpan * item.span) ||
            `el-col-${colSpan}`
      "
    >
      <components
        :is="'item-' + item.itemType"
        v-if="
          !item.hasSlot && item.itemType !== 'text' && item.itemType !== 'title'
        "
        :form="model"
        v-bind="{ ...item }"
        v-on="$listeners"
        :style="{ width: item.width || itemWidth }"
      ></components>

      <span
        v-else-if="!item.hasSlot && item.itemType === 'title'"
        class="custom-form__inline-title"
      >
        {{ item.value }}
      </span>

      <span v-else-if="!item.hasSlot && item.itemType === 'text'">
        {{ (item.formatter && item.formatter(model)) || model[item.prop] }}
      </span>

      <div v-else :style="{ width: item.width || itemWidth }">
        <slot v-bind="item" :name="item.prop" />
      </div>
    </el-form-item>

    <el-form-item
      v-if="footer"
      class="custom-form__footer"
      :class="footerClass"
    >
      <slot name="footer">
        <!--提交按钮-->
        <el-button
          v-if="submitText"
          type="primary"
          @click="submit"
          :loading="prevent && submitting"
        >
          {{ prevent && submitting ? submittingText : submitText }}
        </el-button>
        <!--重置按钮-->
        <el-button
          v-if="resetText"
          :disabled="prevent && submitting"
          type="default"
          @click="reset"
        >
          {{ resetText }}
        </el-button>
        <!--插槽-->
        <slot name="actions"></slot>
        <!--展开-->
        <el-button
          v-if="collapsible"
          :disabled="prevent && submitting"
          type="text"
          @click="toggleCollapsed"
          class="custom-form__collapse"
        >
          <span>
            {{ currentCollapsed ? '展开' : '收起' }}
            <i
              :class="
                currentCollapsed ? 'el-icon-arrow-down' : 'el-icon-arrow-up'
              "
            />
          </span>
        </el-button>
      </slot>
    </el-form-item>
  </el-form>
</template>

<script>
  import { cloneDeep, filter, isEqual } from 'lodash'
  import ItemCheckBox from './item/checkbox'
  import ItemDatePicker from './item/datePicker'
  import ItemInput from './item/input'
  import ItemRadio from './item/radio'
  import ItemSelect from './item/select'
  import ItemSwitch from './item/switch'
  import ItemFilterSelect from './item/filterSelect'
  import ItemUploads from './item/upload'
  import _get from 'lodash/get'
  import _set from 'lodash/set'

  export default {
    name: 'CustomForm',
    components: {
      ItemCheckBox,
      ItemDatePicker,
      ItemInput,
      ItemRadio,
      ItemSelect,
      ItemSwitch,
      ItemFilterSelect,
      ItemUploads
    },
    provide() {
      return {
        customForm: this
      }
    },
    props: {
      // 表单属性
      model: Object,
      rules: Object,
      inline: Boolean,
      labelPosition: { type: String, default: 'left' },
      labelWidth: { type: String, default: 'auto' },
      size: String,
      disabled: { type: Boolean, default: false },

      // 表单项属性
      formConfig: { type: Array, required: true },
      // form-item 项的宽度
      itemWidth: { type: String, default: 'calc(100% - 20px)' },
      column: { type: Number, default: 3 },
      // 显示底部
      footer: { type: Boolean, default: true },
      // 显示头部
      header: { type: Boolean, default: false },
      // 底部对齐方式
      footerAlign: {
        type: String,
        default: 'right',
        validator(val) {
          return ['', 'left', 'right', 'center'].includes(val)
        }
      },
      // 提交按钮文本，false 时不显示
      submitText: {
        type: [String, Boolean],
        default: '提交'
      },
      // 正在提交时按钮文本
      submittingText: {
        type: String,
        default: '正在提交数据...'
      },
      // 提交表单时回调函数，必须要返回Promise
      onSubmit: {
        type: Function
      },
      // 重置按钮文本，false 时不显示
      resetText: {
        type: [String, Boolean],
        default: '重置'
      },
      // 提交数据成功后，重置表单
      resetSubmitSuccess: Boolean,
      // 可折叠
      collapsible: Boolean,
      // 默认收起
      collapsed: { type: Boolean, default: true },
      // 底部另起一行显示，如果可折叠，则该固定底部另起一行
      footerBlock: { type: Boolean, default: true },
      // 防止重复提交
      prevent: { type: Boolean, default: true }
    },
    data() {
      return {
        initValue: {},
        // 正在提交
        submitting: false,
        // 当前的折叠状态
        currentCollapsed: true
      }
    },
    mounted() {
      this.initValue = cloneDeep(this.model)
    },
    computed: {
      colSpan() {
        return 24 / this.column
      },
      footerClass() {
        let colSpanClass =
          this.footerBlock || this.collapsible
            ? 'el-col-24'
            : `el-col-${24 / this.column}`
        return [`is-align-${this.footerAlign}`, colSpanClass]
      },
      headerClass() {
        let colSpanClass =
          this.footerBlock || this.collapsible
            ? 'el-col-24'
            : `el-col-${24 / this.column}`
        return [`is-align-${this.footerAlign}`, colSpanClass]
      },
      currentFormConfig() {
        if (this.collapsible && this.currentCollapsed) {
          return filter(this.formConfig, function (o) {
            return !o.collapsible
          })
        } else {
          return this.formConfig
        }
      }
    },
    watch: {
      collapsed: {
        immediate: true,
        handler(val) {
          this.currentCollapsed = val
        }
      },
      currentCollapsed(val) {
        // 收起时重置表单项的值
        if (val && this.model && this.collapsible) {
          let self = this
          this.$nextTick(() => {
            self.formConfig.forEach((i) => {
              if (i.collapsible) {
                let fieldValue = _get(this.model, i.prop, '')
                _set(this.model, i.prop, fieldValue)
              }
            })
          })
        }
      }
    },
    methods: {
      validate(callback) {
        this.$refs.customForm.validate((valid) => callback(valid))
      },
      validateField(props, callback) {
        this.$refs.customForm.validateField(props, callback)
      },
      /**
       * 提交表单
       * @method submit
       */
      submit() {
        console.log(this.model, '123', this.$slots)
        this.$refs.customForm.validate((valid, object) => {
          if (valid) {
            /**
             *  表单验证通过
             *  @event validate-success
             */
            this.$emit('validate-success')
            if (this.onSubmit) {
              this.submitting = true
              this.onSubmit(this.model, '11111')
                .then(() => {
                  // 提重交表单成功后，置
                  this.resetSubmitSuccess && this.reset()
                  this.$emit('submit-success', this.model, this)
                })
                .finally(() => {
                  this.submitting = false
                })
            }
            /**
             * 表单提交时触发
             * @event submit
             * @param {object} model 表单模型数据
             * @param {VueComponent} vm 表单实例
             */
            console.log('提交表单成功')
            this.$emit('submit', this.model, this)
          } else {
            /**
             *  表单验证不通过
             *  @event validate-fail
             *  @param {object} object 未通过校验的字段
             */
            this.$emit('validate-fail', object)
          }
        })
      },
      /**
       * 重置表单
       * @method reset
       */
      reset() {
        Object.assign(this.model, this.getDefaultValue())
        this.$nextTick(() => {
          this.$refs.customForm && this.$refs.customForm.clearValidate()
          /**
           * 重置表单时触发
           * @event reset
           * @param {VueComponent} vm 表单实例
           */
          this.$emit('reset', this)
        })
      },
      toggleCollapsed() {
        this.currentCollapsed = !this.currentCollapsed
        this.$emit('collapse', this.currentCollapsed, this)
      },
      getDefaultValue() {
        return cloneDeep(this.initValue || {})
      },
      triggerChange(val) {
        clearTimeout(this.changeTimer)
        this.changeTimer = setTimeout(() => {
          /**
           * 表单值改变时触发
           * @event change
           * @param {Object} model 表单模型数据
           */
          this.$emit('change', cloneDeep(val))
        }, 100)
      }
    }
  }
</script>

<style scoped lang="scss">
  .custom-form::after {
    display: block;
    clear: both;
    content: '';
  }

  .custom-form__footer {
    padding-right: 10px;
  }

  .custom-form__header {
    padding-right: 10px;
  }

  .el-form--label-top .el-form-item__label {
    padding: 0;
  }

  .custom-form__footer.is-align-right {
    text-align: right;
  }

  .custom-form__footer.is-align-center {
    text-align: center;
  }

  .custom-form__footer.is-align-left {
    text-align: left;
  }

  .custom-form__footer.is-block {
    display: block;
    width: 100%;
  }

  .custom-form__footer.is-float-right {
    float: right;
  }

  .custom-form__inline-title {
    font-size: 20px;
    font-weight: bold;
  }
</style>
