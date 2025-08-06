<template>
  <div class="countUpContainerClass" :style="countUpContainerStyle">
    <!-- 前缀/icon -->
    <div v-if="prefix" class="countUp__prefix" :style="countUpPrefixStyle">
      <slot name="prefix">{{ prefix }}</slot>
    </div>
    <!-- countUp -->
    <div class="countUp__value">
      <i-count-up
        :endVal="value"
        :options="countUpOptions"
        @ready="onReady"/>
    </div>
    <!-- 后缀 -->
    <div v-if="suffix" class="countUp__suffix" :style="countUpSuffixStyle">
      <slot name="suffix">{{ suffix }}</slot>
    </div>
  </div>
</template>

<script>
import ICountUp from 'vue-countup-v2'

const defaultCountUp = {
  auto: true, // 是否自动开始计数，默认为自动开始
  startVal: 0,  // 计数初始值，不限正负数，默认值为0
  decimalPlaces: 0, // 计数器数值精度。默认值为0
  duration: 2,  // 计数器动画持续时间，即计数器从开始到结束的时间，单位为秒，默认值为2秒
  useGrouping: true,  // 计数器是否采用带格式的值，如10,000和10000，默认值为使用
  useEasing: true,  // 是否显示渐入渐出效果。默认值显示
  separator: ',', // 分割值的符号，默认值为','
}

export default {
  name: "CustomCountUp",
  components: {ICountUp},
  props: {
    instance: null,
    // 数字
    value: [Number],
    // 默认值
    defaultValue: {type: [Number, String], default: 0},
    // 前缀
    prefix: {type: String},
    // 后缀
    suffix: {type: String},
    // 精度
    decimalPlaces: {type: Number, default: 0},
    // 是否采用分隔符
    useGrouping: true,
    // 分隔符
    separator: ',',
    // 前缀 和 后缀采用下标显示
    sup: Boolean,
    // 数字字体大小
    fontSize: {type: String, default: '80px'},
    // 数字字体颜色
    fontColor: {type: String},
    // 前缀字体大小
    prefixFontSize: {type: String},
    prefixFontColor: {type: String},
    // 后缀字体大小
    suffixFontSize: {type: String},
    suffixFontColor: {type: String}
  },
  computed: {
    countUpOptions() {
      return {
        ...defaultCountUp,
        decimalPlaces: this.decimalPlaces,
        useGrouping: this.useGrouping,
        separator: this.separator
      }
    },
    countUpContainerStyle() {
      return {
        fontSize: this.fontSize,
        color: this.fontColor,
        'align-items': this.sup ? 'baseline' : 'center'
      }
    },
    countUpPrefixStyle() {
      return {
        fontSize: this.prefixFontSize,
        color: this.prefixFontColor,
      }
    },
    countUpSuffixStyle() {
      return {
        fontSize: this.suffixFontSize,
        color: this.suffixFontColor
      }
    }
  },
  methods: {
    onReady(instance, CountUp) {
      console.log('CountUp Ready')
    }
  }
}
</script>

<style scoped lang="scss">
.countUpContainerClass {
  display: flex;
  justify-content: center;
}
.countUp__value {
  font-weight: bolder;
  margin-left: 5px;
  margin-right: 5px;
}
</style>
