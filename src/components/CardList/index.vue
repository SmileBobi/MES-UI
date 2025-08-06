<template>
  <div class="card-list">
    <!--  列表内容  -->
    <div
      v-if="list && list.length && !currentLoading"
      class="card-list__wrapper"
    >
      <div
        v-for="(item, index) in list"
        :key="'card-item-' + index"
        class="card-item__content"
        :style="cardItemStyle"
      >
        <slot
          v-if="!item.hidden"
          v-bind="{
            item,
            index,
            page: currentPage,
            pageSize: currentPageSize,
            total: currentTotal,
            columns: currentColumn
          }"
        >
          {{ item }}
        </slot>
      </div>
    </div>

    <!--  加载中提示 -->
    <div v-if="currentLoading" class="card-list__loading">
      <slot name="loading">正在努力加载数据</slot>
    </div>

    <!--  无数据显示 -->
    <div
      v-if="!currentLoading && (!list || !list.length)"
      class="card-list__empty"
    >
      <slot name="empty">暂无数据</slot>
    </div>

    <!--  列表底部自定义内容  -->
    <div v-if="$slots.append" class="card-list__append">
      <slot name="append"></slot>
    </div>

    <!--  分页  -->
    <el-pagination
      v-if="pager && currentTotal"
      class="card-list__pager"
      ref="pager"
      v-bind="pagerProps"
      :total="currentTotal"
      :current-page="currentPage"
      @size-change="handlePageSizeChange"
      @current-change="handlePageChange"
    ></el-pagination>
  </div>
</template>

<script>
  import responsive, { responsiveArray } from '@/utils/responsive'
  import { slice } from 'lodash'

  // 分页组件默认配置
  const defaultPagerProps = {
    align: 'center',
    background: true,
    layout: 'prev, pager, next'
  }

  export default {
    name: 'CardList',
    props: {
      // 数据
      data: Array,
      // 数据加载函数，loader 优先 data，函数必须要返回 Promise，回调{list, total}
      loader: Function,
      // 显示列数，支持响应式对象设置 {xxl, xl, lg, md, sm, xs}
      columns: {
        type: [Number, Object],
        default: 3,
        validator(val) {
          return typeof val === 'number' ? 24 % val === 0 : true
        }
      },
      // 初始页码，从1开始
      page: { type: Number, default: 1 },
      // 每页显示几条
      pageSize: { type: Number, default: 12 },
      // 记录数
      total: { type: Number, default: 0 },
      // 分页配置
      pager: { type: [Boolean, Object] },
      // 初始化完成后调用 loader
      auto: { type: Boolean, default: true },
      // 栅格间隔
      gutter: { type: Number, default: 12 },
      loading: Boolean
    },
    data() {
      return {
        screenToken: '',
        list: [],
        // 响应式场景，例如 { xxl: false, xl: true }
        screens: {},
        currentColumn: 3,
        currentPage: this.page,
        currentTotal: this.total,
        currentPageSize: this.pageSize,
        currentLoading: this.loading
      }
    },
    computed: {
      span() {
        return Math.ceil(24 / this.currentColumn)
      },
      rowNum() {
        return this.list && this.list.length
          ? Math.ceil(this.list.length / this.currentColumn)
          : 0
      },
      cardItemStyle() {
        let width = 100 / this.currentColumn
        width = width + '%'
        return {
          width: `calc(${width} - 10px)`,
          paddingBottom: `${this.gutter}px`
        }
      },
      pagerProps() {
        return {
          ...defaultPagerProps,
          ...this.pager,
          pageSize: this.pageSize,
          total: this.total,
          currentPage: this.page
        }
      }
    },
    watch: {
      data: {
        immediate: true,
        handler(val = []) {
          this.list = Object.freeze(val.slice(0))
          if (this.list && this.currentColumn && this.currentColumn > 0) {
            let number = this.list.length % this.currentColumn
            for (let i = 0; i < number; i++) {
              let emptyObj = {
                hidden: true
              }
              this.list = this.list.concat(emptyObj)
            }
          }
        }
      },
      loading: {
        immediate: true,
        handler(val) {
          this.currentLoading = val
        }
      },
      columns: {
        immediate: true,
        handler() {
          this.setupResponsive()
          this.currentColumn = this.getResponsiveValue()
        }
      },
      screens() {
        this.currentColumn = this.getResponsiveValue()
      },
      pagerProps: {
        immediate: true,
        handler(props) {
          this.currentPage = props.currentPage
          this.currentTotal = props.total
          this.currentPageSize = props.pageSize
          this.auto && this.$nextTick(this.load)
        }
      }
    },
    beforeDestroy() {
      this.screenToken && responsive.off(this.screenToken)
    },
    methods: {
      getRowList(rowIndex) {
        let startIndex = (rowIndex - 1) * this.currentColumn
        let endIndex = rowIndex * this.currentColumn
        if (endIndex > this.list.length) {
          let result = slice(this.list, startIndex)
          for (let i = 0; i < endIndex - this.list.length; i++) {
            result.push({ hidden: true })
          }
          return result
        } else {
          return slice(this.list, startIndex, endIndex)
        }
      },
      load() {
        if (!this.loader) return

        this.currentLoading = true
        this.loader(this.currentPage, this.currentPageSize)
          .then((res) => {
            this.list = res.list
            this.currentTotal = res.total || 0
            this.$emit('success', res)
          })
          .catch((e) => {
            this.$emit('error', e)
          })
          .finally((r) => {
            this.currentLoading = false
          })
      },
      // 开启响应式
      setupResponsive() {
        this.screenToken && responsive.off(this.screenToken)
        // 参数时对象类型，即开启响应式
        if (typeof this.columns !== 'object') return
        this.screenToken = responsive.on((screens) => {
          this.screens = screens
        })
      },
      getResponsiveValue() {
        const columns = this.columns
        const defaultValue = 3
        if (!columns) return defaultValue
        // 参数是对象类型，即开启响应式
        if (typeof columns === 'object') {
          if (!responsiveArray) return defaultValue
          for (let i = 0; i < responsiveArray.length; i++) {
            const breakpoint = responsiveArray[i]
            if (this.screens[breakpoint]) {
              return columns[breakpoint] || defaultValue
            }
          }
        }
        return columns
      },
      handlePageChange(page) {
        this.currentPage = page
        this.$emit('page-change', page, this.currentPageSize)
        this.load()
      },
      handlePageSizeChange(size) {
        this.currentPage = 1
        this.currentPageSize = size
        /**
         * 页大小变化时触发
         * @event size-change
         * @param {number} pageSize 页大小
         */
        this.$emit('size-change', size)
        this.load()
      },
      refresh(page) {
        this.currentPage = page || this.currentPage
        this.load()
      }
    }
  }
</script>

<style lang="scss">
  .card-list {
    height: 100%;
  }

  .card-list__wrapper {
    display: flex;
    flex-wrap: wrap;
    //height: 100%;
    overflow-x: hidden;
    overflow-y: auto;
  }

  .card-list__empty {
    padding: 20px;
    text-align: center;
  }

  .card-list__loading {
    padding: 20px;
    text-align: center;
  }

  .card-list__pager {
    margin-top: 12px;
  }

  .card-item__content {
    padding: 5px;
  }
</style>
