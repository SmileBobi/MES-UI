<template>
  <div>
    <el-dialog title="处理结果" :visible.sync="visible"
               width="800px"
               destroy-on-close
               append-to-body>
      <div>
        <p>单据执行成功： {{successTotal}}张；失败： {{failTotal}}张</p>
      </div>
      <div class="curd-table-class-div">
        <custom-table :columns="tableColumns"
                      :data='tableData'
                      :show-operation="showOperation"
                      :serial-number="true"
                      :fit="true"
                      :custom-height="true"
                      :custom-table-height='250'
                      @page-change='handlePageChange'
                      toolbar
                      @size-change='handlePageSizeChange'>
        </custom-table>
      </div>
    </el-dialog>
  </div>
</template>

<script>

  export default {
    name: "CustomResult",
    props: {
      showOperation: {type: Boolean, default: false},
      dialogVisible: Boolean,
      /******* 结果列表 ********/
      tableColumns: {type: Array, required: true},
      // 表格数据
      tableData: {
        type: Array,
        default() {
          return []
        },
      },
      //成功张数
      successTotal: {type: Number, required: 0},
      //失败张数
      failTotal: {type: Number, required: 0},

    },
    data() {
      return {
        visible: false
      }
    },
    methods: {
      handlePageSizeChange(pageSize) {
        this.pageSize = pageSize
      },
      handlePageChange(pageIndex) {
        this.pageIndex = pageIndex
      },
    },
    watch: {
      dialogVisible() {
        if (this.dialogVisible) {
          this.visible = true;
        }
      },
      visible() {
        if (!this.visible) {
          this.$emit('onClose', false);
        }
      }
    },
    beforeDestroy() {
    }
  }
</script>

<style>
  .curd-table-class-div {
    margin-top: -50px;
  }
</style>
