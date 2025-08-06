<template>
  <div>
    <div class="curd-page-container common-container">
      <div class="query-form-class">
        <div v-if="queryFormTitle" class="query-form-title">
          {{ queryFormTitle }}
        </div>
        <custom-form
          ref="queryForm"
          :form-config="queryFormConfig"
          :model="queryFormData"
          :rules="queryFormRules"
          :label-width="queryFormLabelWidth"
          submit-text="查询"
          @reset="reset"
          @submit="query"
          v-show="!queryForm"
        ></custom-form>
      </div>

      <div class="curd-page-splitter" v-show="!queryForm"></div>

      <slot name="table-pre"></slot>

      <div class="curd-table-class">
        <custom-table
          :columns="tableColumns"
          :data="tableData"
          :is-pager="false"
          :checkbox="checkbox"
          @onSelect="selectFunction"
          toolbar
        >
          <template
            v-for="(_, name) in $scopedSlots"
            :slot="name"
            slot-scope="row"
          >
            <slot :name="name" v-bind="row" />
          </template>
          <template #title>
            <span class="table-title">{{ tableTitle }}</span>
          </template>
          <template #default="scope">
            <slot name="more-operations" v-bind="scope" />
          </template>
          <template #actions>
            <el-button @click="exportExcel" v-if="exportFileName">
              导出
            </el-button>
            <slot name="more-actions" />
          </template>
        </custom-table>
      </div>
    </div>
  </div>
</template>

<script>
  import dayjs from 'dayjs'
  export default {
    name: 'ListPage',
    props: {
      queryFormRules: Object,
      queryFormLabelWidth: { type: String, default: '0' },
      queryFormData: { type: Object, required: true },
      queryFormConfig: { type: Array, required: true },
      queryFunction: { type: Function, required: true },
      queryFormReset: { type: [Boolean, String] },
      tableColumns: { type: Array, required: true },
      checkbox: { type: Boolean, default: false },
      tableTitle: { type: String, default: '数据列表' },
      queryFormTitle: String,
      exportFileName: String,
      exportDataAnalyse: Function,
      queryForm: Boolean
    },
    data() {
      return {
        tableData: [],
        submitText: '提交',
        resetText: '重置'
      }
    },
    methods: {
      selectFunction(val) {
        if (!this.checkbox) {
          return false
        }
        this.$emit('onSelect', val)
      },
      reset() {
        this.$emit('reset')
      },
      query(formData) {
        this.$refs.queryForm.validate((valid) => {
          if (valid) {
            let params = {}
            Object.assign(params, formData)
            this.queryFunction(params).then((res) => {
              this.tableData = res.data
              this.$emit('query-success', params, res)
            })
          }
        })
      },
      exportExcel() {
        if (!this.tableData || this.tableData.length === 0) {
          this.$message.error('没有要导出的数据')
          return
        }
        import('@/utils/Export2Excel').then((excel) => {
          const tHeader = this.tableColumns.map((c) => c.label)
          const filterVal = this.tableColumns.map((c) => c.prop)
          const formatterList = this.tableColumns.map((c) => {
            return {
              prop: c.prop,
              formatter: c.formatter,
              enumType: c.enumType,
              dateFormat: c.dateFormat
            }
          })
          let rawData = []
          for (const formatterElement of formatterList) {
            rawData = this.tableData.map((row) => {
              if (formatterElement.formatter) {
                row[formatterElement.prop] = formatterElement.formatter(row)
              } else if (formatterElement.enumType) {
                row[formatterElement.prop] = this.$enum.getDescByValue(
                  formatterElement.enumType,
                  row[formatterElement.prop]
                )
              } else if (formatterElement.dateFormat) {
                row[formatterElement.prop] = row[formatterElement.prop]
                  ? dayjs(row[formatterElement.prop]).format(
                      formatterElement.dateFormat
                    )
                  : ''
              }
              return row
            })
          }
          // if (this.exportDataAnalyse) {
          //   rawData = this.exportDataAnalyse(this.tableData)
          // }
          const list = this.formatJson(filterVal, rawData)
          excel.export_json_to_excel({
            header: tHeader,
            data: list,
            filename: this.exportFileName
          })
        })
      },
      formatJson(filterVal, jsonData) {
        return jsonData.map((v) =>
          filterVal.map((j) => {
            let val = v[j]
            if (val === undefined) {
              return ''
            } else {
              return val
            }
          })
        )
      }
    }
  }
</script>

<style scoped lang="scss">
  .curd-page-container {
    padding-right: $base-padding * 2;
    padding-left: $base-padding * 2;
  }

  .query-form-class {
    margin-top: 20px;
  }

  .curd-table-class {
    margin-top: 20px;
  }

  .query-form-title,
  .table-title {
    position: relative;
    padding-left: 10px;
    margin: 20px 0;
    font-weight: bold;

    &::before {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      display: block;
      width: 2px;
      content: '';
      background-color: #4d8cf7;
      border-radius: 0 2px 2px 0;
    }
  }

  .curd-page-splitter {
    height: 10px;
    width: 100%;
    background-color: #f7f7f7;
  }

  .curd-page-tool-bar {
    display: inline-flex;
    align-items: center;
    width: 100%;
    background-color: white;
    padding-left: 20px;

    > * {
      padding-left: 5px;
      padding-right: 5px;
    }
  }
</style>
