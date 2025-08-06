<template>
  <div :class='flexClasses'>
    <slot></slot>
  </div>
</template>

<script>

  import responsive, {responsiveArray} from '@/utils/responsive'

  // 响应式默认配置
  const defaultColumnMap = {
    xxl: 3,
    xl: 3,
    lg: 3,
    md: 3,
    sm: 2,
    xs: 2
  }

  export default {
    name: 'CustomFlex',
    props: {
      // 是否内行元素
      inline: Boolean,
      // flex-direction属性决定主轴的方向（即项目的排列方向）
      direction: {
        type: String,
        default: 'row',
        validator(val) {
          // row（默认值）：主轴为水平方向，起点在左端
          // row-reverse ：主轴为水平方向，起点在右端
          // column ：主轴为垂直方向，起点在上沿
          // column-reverse ：主轴为垂直方向，起点在下沿
          return ['row', 'row-reverse', 'column', 'column-reverse'].includes(val)
        }
      },
      // 默认情况下，项目都排在一条线（又称“轴线”上）。flex-wrap属性定义，如果一条轴线排不下，如何换行
      wrap: {
        type: String,
        default: 'nowrap',
        validator(val) {
          // nowrap（默认）：不换行
          // wrap ：换行，第一行在上方
          // wrap-reverse ：换行，第一行在下方
          return ['nowrap', 'wrap', 'wrap-reverse'].includes(val)
        }
      },
      // 项目在主轴上的对齐方式
      justify: {
        type: String,
        default: 'flex-start',
        validator(val) {
          // flex-start（默认值）：左对齐
          // flex-end：右对齐
          // center： 居中
          // space-between：两端对齐，项目之间的间隔都相等。
          // space-around：每个项目两侧的间隔相等。所以，项目之间的间隔比项目与边框的间隔大一倍。
          return ['flex-start', 'flex-end', 'center', 'space-between', 'space-around', 'space-evenly'].includes(val)
        }
      },
      // 属性定义项目在交叉轴上如何对齐。
      alignItems: {
        type: String,
        default: 'stretch',
        validator(val) {
          // flex-start：交叉轴的起点对齐。
          // flex-end：交叉轴的终点对齐。
          // center：交叉轴的中点对齐。
          // baseline: 项目的第一行文字的基线对齐。
          // stretch（默认值）：如果项目未设置高度或设为auto，将占满整个容器的高度。
          return ['flex-start', 'flex-end', 'center', 'baseline', 'stretch'].includes(val)
        }
      },
      // 属性定义了多根轴线的对齐方式。如果项目只有一根轴线，该属性不起作用。
      alignContent: {
        type: String,
        default: 'stretch',
        validator(val) {
          // flex-start：与交叉轴的起点对齐。
          // flex-end：与交叉轴的终点对齐。
          // center：与交叉轴的中点对齐。
          // space-between：与交叉轴两端对齐，轴线之间的间隔平均分布。
          // space-around：每根轴线两侧的间隔都相等。所以，轴线之间的间隔比轴线与边框的间隔大一倍。
          // stretch（默认值）：轴线占满整个交叉轴。
          return ['flex-start', 'flex-end', 'center', 'space-between', 'space-around', 'space-evenly', 'stretch'].includes(val)
        }
      },
      // 显示边框
      border: {
        type: Boolean
      },
      // 适配父容器
      fit: { type: Boolean, default: true },
      // 适配列数,支持响应配置， direction为 row 或 row-reverse 时有效
      column: [Number, Object]
    },
    provide() {
      return {
        flex: this
      }
    },
    data() {
      return {
        screens: {}
      }
    },
    computed: {
      flexClasses() {
        return [
          'custom-flex',
          `is-direction-${this.direction}`,
          `is-wrap-${this.wrap}`,
          `is-justify-${this.justify}`,
          `is-align-items-${this.alignItems}`,
          `is-align-content-${this.alignContent}`,
          {
            'is-inline': this.inline,
            'is-border': this.border,
            'is-fit': this.fit
          }
        ]
      }
    },
    methods: {
      getColumn() {
        if (typeof this.column === 'object') {
          for (let i = 0; i < responsiveArray.length; i++) {
            const breakpoint = responsiveArray[i]
            if (this.screens[breakpoint]) {
              return this.column[breakpoint] || defaultColumnMap[breakpoint]
            }
          }
        }
        if (typeof this.column === 'number') {
          return this.column
        }

        return null
      }
    },
    mounted() {
      this.token = responsive.on(screens => {
        if (typeof this.column !== 'object') {
          return
        }
        this.screens = screens
      })
    },
    beforeDestroy() {
      responsive.off(this.token)
    }
  }
</script>

<style scoped lang='scss'>
.custom-flex {
  display: flex;
}

.is-border {
  border-top: $base-border-radius solid $base-border-color;
  border-left: $base-border-radius sold $base-border-color;
  > .custom-flex-item {
    border-right: $base-border-radius sold $base-border-color;
    border-bottom: $base-border-radius sold $base-border-color;
  }
}

.is-inline {
  display: inline-flex;
}

.is-fit {
  width: 100%;
  height: 100%
}

.is-direction-row {
  flex-direction: row;
}

.is-direction-row-reverse {
  flex-direction: row-reverse;
}

.is-direction-column {
  flex-direction: column;
}

.is-direction-column-reverse {
  flex-direction: column-reverse;
}

.is-wrap-nowrap {
  flex-wrap: nowrap;
}

.is-wrap-wrap {
  flex-wrap: wrap;
}

.is-wrap-wrap-reverse {
  flex-wrap: wrap-reverse;
}

.is-justify-flex-start {
  justify-content: flex-start;
}

.is-justify-flex-end {
  justify-content: flex-end;
}

.is-justify-center {
  justify-content: center;
}

.is-justify-space-between {
  justify-content: space-between;
}

.is-justify-space-around {
  justify-content: space-around;
}

.is-justify-space-evenly {
  justify-content: space-evenly;
}

.is-align-items-stretch {
  align-items: stretch;

}
.is-align-items-flex-start {
  align-items: flex-start;
}
.is-align-items-flex-end {
  align-items: flex-end;
}
.is-align-items-center {
  align-items: center;
}
.is-align-items-baseline {
  align-items: baseline;

  > .my-flex-item > .my-flex-item__inner {
    position: static;
  }
}

.is-align-content-stretch {
  align-content: stretch;
}
.is-align-content-flex-start {
  align-content: flex-start;
}
.is-align-content-flex-end {
  align-content: flex-end;
}
.is-align-content-center {
  align-content: center;
}
.is-align-content-space-between {
  align-content: space-between;
}
.is-align-content-space-around {
  align-content: space-around;
}
</style>
