<template>
  <el-card class='custom-panel' :shadow='shadow' :class='panelClasses' :body-style='cardBodyStyle'>
    <template #header v-if='header'>
      <div class='custom-panel__header' ref='header' :style='headerStyle'>
        <custom-header :title='title'
                       :icon='icon'
                       :background='titleBackground'>
          <template #title>
            <slot name='title'></slot>
          </template>
          <template #handle>
            <slot name='handle'></slot>
          </template>
        </custom-header>
      </div>
    </template>

    <div class='custom-panel__body'
         :class='{"is-fit": fit}'
         :style='bodyStyle'>
      <slot></slot>
    </div>

    <div v-if='$slots.footer'
         ref='footer'
         class='custom-panel__footer'
         :class='`is-${footerAlign}`'
         :style='footerStyle'>
      <slot name='footer'></slot>
    </div>

  </el-card>
</template>

<script>
export default {
  name: 'CustomPanel',
  props: {
    // 显示头部
    header: {type: Boolean, default: true},
    // 设置阴影显示时机
    shadow: {
      type: String, default: 'always', validator(val) {
        return ['always', 'hover', 'never'].includes(val)
      },
    },
    // 标题文本
    title: String,
    // 标题是否显示背景
    titleBackground: {type: Boolean, default: false},
    // 标题 icon
    icon: String,
    // 充满父组件
    fit: {type: Boolean, default: false},
    // body样式
    bodyStyle: Object,
    // 底部样式
    footerStyle: Object,
    // 头部样式
    headerStyle: Object,
    // 底部对齐方式
    footerAlign: {
      type: String, default: 'right', validator(val) {
        return ['left', 'center', 'right'].includes(val)
      },
    },
    // 显示边框
    border: {type: Boolean, default: true}
  },
  data() {
    return {
      headerHeight: 0
    }
  },
  computed: {
    panelClasses() {
      return {
        'is-fit': this.fit,
        'is-no-border': !this.border,
      }
    },
    cardBodyStyle() {
      let _style = {}
      if (this.fit) {
        _style.height = `calc(100% - ${this.headerHeight}px)`
      }
      return _style
    }
  },
  mounted() {
    this.setHeight()
  },
  methods: {
    setHeight() {
      if (this.$refs.header) {
        this.headerHeight = this.$refs.header.getBoundingClientRect().height
      } else {
        this.headerHeight = 0
      }
    }
  }
}
</script>

<style lang='scss'>

.is-fit {
  height: 100%;
}

.custom-panel {

  > .el-card__header {
    padding: 0;
  }

  > .el-card__body {
    padding: 0;
  }

  > .custom-header {
    margin-bottom: 0;
  }

  .custom-panel__body {
    padding: 1.2rem;
  }

  .custom-panel__body .is-fit {
    height: 100%;
  }

  .custom-panel__footer {
    box-sizing: border-box;
    padding: 1.2rem;

    > .is-left {
      text-align: left;
    }

    > .is-right {
      text-align: right;
    }

    > .is-center {
      text-align: center;
    }
  }

}

</style>
