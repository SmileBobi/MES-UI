<template>
  <div class="custom-table">
    <toolbar v-if="toolbar" ref="toolbar" :title="title" :size="$attrs.size">
      <slot name="title" slot="title"></slot>
      <slot name="actions" slot="actions"></slot>
    </toolbar>
    <div class="custom-table__wrapper" :style="{ height: tableHeight }">
      <slot name="prepend"></slot>
      <el-table
        ref="elTable"
        v-bind="$attrs"
        :data="list"
        :row-key="rowKey"
        v-on="$listeners"
        :header-cell-class-name="getHeaderCellClasses"
        @row-click="clickRow"
        @select="handleSelection"
        @select-all="handleSelectionAll"
        @selection-change="handleSelectionChange"
        :height="customHeight ? customTableHeight : tableHeight ? '100%' : null"
      >
        <el-table-column
          header-align="center"
          align="center"
          :label-class-name="checkBoxLabelClasses"
          v-if="checkbox"
          :selectable="selectable"
          type="selection"
          :reserve-selection="reserveSelection"
          width="50"
        ></el-table-column>
        <el-table-column
          fixed
          label="序号"
          type="index"
          width="80"
          v-if="serialNumber"
        ></el-table-column>
        <el-table-column v-if="expend" type="expand">
          <template #default="scope">
            <slot name="expand" v-bind="scope.row" />
          </template>
        </el-table-column>
        <el-table-column
          v-for="(item, index) in columns"
          :key="'cTable' + index"
          :type="item.type"
          :index="item.index"
          :prop="item.prop"
          :label="item.label"
          :width="item.width || ''"
          :formatter="getFormatter(item)"
          :fixed="item.fixed"
        >
          <template
            v-if="
              item.type == 'button' &&
              (item.prop == 'measurementDataAddress' ||
                item.prop == 'entrustFileUrl' ||
                item.prop == 'firstInspectionFileUrl' ||
                item.prop == 'acceptFileAddress' ||
                item.prop == 'engineerFileAddress' ||
                item.prop == 'fileAddress')
            "
            #default="scope"
          >
            <a
              v-if="scope.row[item.prop]"
              download
              :href="scope.row[item.prop]"
            >
              下载
            </a>
          </template>
          <template
            v-else-if="
              item.type == 'button' && item.prop == 'gaugeSheetAddress'
            "
            #default="scope"
          >
            <!-- <el-button type="text" @click="preview(scope.row[item.prop])">
              预览
            </el-button> -->
            <a
              v-if="scope.row[item.prop]"
              :href="scope.row[item.prop]"
              target="_blank"
            >
              预览
            </a>
          </template>
          <template
            v-else-if="$scopedSlots[item.prop] && item.hasSlot"
            #default="scope"
          >
            <slot :name="item.prop" v-bind="scope.row" />
          </template>
          <template v-else-if="item.editable" #default="scope">
            <div v-if="item.editType === 'datePicker'">
              <el-date-picker
                size="mini"
                :type="item.datePickerType"
                style="width: 90%"
                v-model.lazy="scope.row[item.prop]"
                :value-format="item.valueFormat"
              />
            </div>
            <div class="el-input--mini" v-else>
              <input
                :type="item.inputType || 'text'"
                v-model.lazy="scope.row[item.prop]"
                class="el-input__inner"
                :placeholder="item.placeholder"
              />
            </div>
          </template>
          <!--<slot v-if='`$slots[item.prop]`' :name='item.prop'/>-->
        </el-table-column>
        <el-table-column
          v-if="showOperation"
          label="操作"
          :width="operationWidth"
        >
          <template #default="scope">
            <slot v-bind="scope"></slot>
          </template>
        </el-table-column>
        <!--自动无数据显示，插槽-->
        <slot name="empty" slot="empty"></slot>
      </el-table>
    </div>
    <div class="pager-box">
      <div class="summary" v-if="summary">汇总：{{ summaryNub }}</div>
      <el-pagination
        v-if="isPager && pagination !== null && currentTotal"
        ref="pager"
        v-bind="pagerProps"
        :total="currentTotal"
        :current-page="pageIndex"
        :page-size="pageSize"
        :page-sizes="pageSizes"
        class="custom-table__pager"
        @size-change="handlePageSizeChange"
        @current-change="handlePageChange"
      ></el-pagination>
    </div>
  </div>
</template>

<script>
  import { baseURL } from '@/config'
  import Toolbar from '@/components/CustomTable/Toolbar'
  import { isEqual, parseInt, get } from 'lodash'
  import { getStyle } from 'element-ui/lib/utils/dom'
  import dayjs from 'dayjs'

  export default {
    name: 'CustomTable',
    components: { Toolbar },
    props: {
      radio: { type: Boolean, default: false },
      // 显示展开
      expend: Boolean,
      // 显示多选框
      checkbox: Boolean,
      //显示序号
      serialNumber: Boolean,
      // checkbox 显示全选
      checkAll: {
        type: Boolean,
        default: true
      },
      // 标题
      title: String,
      // 工具区
      toolbar: Boolean,
      // 表头加背景色
      headerBackground: Boolean,
      // 表格数据
      data: {
        type: Array,
        default() {
          return []
        }
      },
      // 列配置
      columns: {
        type: Array,
        default() {
          return []
        }
      },
      // 显示loading
      loading: Boolean,
      // 适应父容器
      fit: Boolean,
      // 初始页码
      pageIndex: { type: Number, default: 1 },
      // 初始页大小
      pageSize: { type: Number, default: 10 },
      // 数组总数
      total: { type: Number, default: 0 },
      // 分页组件其他配置
      pagination: {
        type: [Object, Boolean],
        default() {
          return {
            background: true,
            layout: '->, total, sizes, pager, jumper'
          }
        }
      },
      pageSizes: {
        type: Array,
        default() {
          return [10, 20, 50, 100]
        }
      },
      // 加载数据函数
      loader: Function,
      // 实例化自动调用加载函数
      auto: { type: Boolean, default: true },
      isPager: { type: Boolean, default: true },
      showOperation: { type: Boolean, default: false },
      summary: { type: Boolean, default: false },
      operationWidth: String,
      // 返回当前行是否可以勾选，Function(row, index)
      selectable: Function,
      // 获取 rowKey
      rowKey: Function,
      reserveSelection: { type: Boolean, default: false },
      //自定义表高度
      customHeight: { type: Boolean, default: false },
      customTableHeight: { type: Number, default: 0 }
    },
    data() {
      return {
        get: get,
        list: [],
        currentTotal: this.total,
        currentLoading: this.loading,
        errorMessage: null,
        toolbarHeight: 0,
        pagerHeight: 0,
        multipleSelection: [],
        summaryNub: 0,
        baseURL: baseURL
      }
    },
    computed: {
      classes() {
        return {
          'is-fit': this.fit,
          'custom-table--header-bg': this.headerBackground
        }
      },
      tableHeight() {
        if (!this.fit) return null
        return `calc(100% - ${this.toolbarHeight + this.pagerHeight}px)`
      },
      pagerProps() {
        return {
          ...this.pagination,
          pageSize: this.pageSize,
          total: this.total,
          currentPage: this.pageIndex
        }
      },
      checkBoxLabelClasses() {
        return this.checkAll ? '' : 'checkbox-not-show'
      }
    },
    watch: {
      data: {
        immediate: true,
        handler(val = []) {
          this.summaryNub = 0
          this.list = Object.freeze(val.slice(0))
          console.log(this.list)
          this.list.forEach((item) => {
            this.summaryNub += item.count
          })
        }
      },
      pagerProps: {
        immediate: true,
        handler(props, oldProps) {
          if (!isEqual(props, oldProps)) {
            this.currentTotal = props.total
            this.auto && this.$nextTick(this.load)
          }
        }
      }
    },
    methods: {
      handleSelectionAll(data) {
        if (data.length > 1 && this.radio) {
          data.length = 1
        }
      },
      handleSelection(data) {
        if (data.length > 1 && this.radio) {
          const delRow = data.shift()
          this.$refs.elTable.toggleRowSelection(delRow, false)
        }
      },
      handleSelectionChange(data) {
        this.multipleSelection = data
        this.$emit('onSelect', data)
      },
      // 将选中的状态值抛出去接收
      comSelect(selectData) {
        if (!this.checkbox) {
          return false
        }
        this.$emit('onSelect', selectData)
      },
      updateView() {
        if (this.$refs.toolbar) {
          const el = this.$refs.toolbar.$el
          const marginBottom = parseInt(getStyle(el, 'margin-bottom')) || 0
          this.toolbarHeight = el.getBoundingClientRect().height + marginBottom
        }
        if (this.$refs.pager) {
          this.pagerHeight = this.$refs.pager.$el.getBoundingClientRect().height
        }
      },
      load() {
        if (!this.loader) return
        this.currentLoading = true
        this.errorMessage = null
        this.loader(this.pageIndex, this.pageSize)
          .then((res) => {
            if (res.success) {
              if (res.data instanceof Array) {
                this.list = res.data
              } else {
                this.currentTotal = res.data.total
                this.list = res.data.data
              }
              this.$emit('success', res)
            }
          })
          .catch((e) => {
            this.errorMessage = e
            this.$emit('error', e)
          })
          .finally(() => {
            this.currentLoading = false
          })
      },
      handlePageChange(pageIndex) {
        this.$emit('page-change', pageIndex)
        this.load()
      },
      handlePageSizeChange(size) {
        this.$emit('size-change', size)
        this.load()
      },
      pagerLoaded(res) {
        this.list = this.freeze ? Object.freeze(res.list || []) : res.list || []
      },
      getFormatter(rowConfig) {
        if (rowConfig.formatter) return rowConfig.formatter
        if (rowConfig.enumType) {
          return (rowData) => {
            let desc = this.$enum.getDescByValue(
              rowConfig.enumType,
              rowData[rowConfig.prop]
            )
            return desc
          }
        }
        if (rowConfig.dateFormat) {
          return (rowData) => {
            let data = rowData[rowConfig.prop]
            return data ? dayjs(data).format(rowConfig.dateFormat) : ''
          }
        }
      },
      getHeaderCellClasses(header) {
        if (header.columnIndex === 0) {
          return 'table-header__start'
        } else if (header.columnIndex === header.row.length - 1) {
          return 'table-header__end'
        }
        return ''
      },
      clickRow(row) {
        if (this.selectable) {
          let selectable = this.selectable(row)
          if (!selectable) {
            return
          }
        }
        // this.$refs.elTable.toggleRowSelection(row)
        if (this.radio) {
          this.handleSelection(this.multipleSelection)
        }
      },
      clearNonSelectableRow() {
        if (!this.selectable) {
          return
        }
        let selection = this.$refs.elTable.selection
        if (!selection) {
          return
        }
        for (let item of selection) {
          let selectable = this.selectable(item)
          if (!selectable) {
            this.$refs.elTable.toggleRowSelection(item, false)
          }
        }
      }
      // preview(url) {
      //   window.open(url, 'blank')
      // }
    },
    mounted() {
      this.updateView()
    }
  }
</script>

<style lang="scss">
  .checkbox-not-show {
    .el-checkbox {
      display: none;
    }
  }

  .table-header__start {
    border-top-left-radius: $base-border-radius;
  }

  .table-header__end {
    border-top-right-radius: $base-border-radius;
  }
  .pager-box {
    display: flex;
    align-content: center;
    justify-content: flex-end;
    .summary {
      line-height: 60px;
      padding-right: 50px;
    }
  }
</style>
