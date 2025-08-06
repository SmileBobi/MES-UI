<template>

  <div style="display: inline-block">

    <el-button :type="btnType"
               @click="showDialog"
               >{{ btnMessage }}</el-button>

    <el-dialog :title="title"
               :width="width"
               v-if="dialogVisible"
               :visible.sync="dialogVisible">

      <custom-form v-bind="$attrs"
                   v-on="$listeners"
                   :model="model"
                   ref="dialogForm"
                   :submit-text="false"
                   :reset-text="false"
                   :footer="false">
        <template v-for="(_, name) in $scopedSlots" :slot="name">
          <slot :name="name"/>
        </template>
      </custom-form>

      <template #footer>
        <el-button @click="closeDialog">取消</el-button>
        <el-button @click="reset">重置</el-button>
        <el-button type="primary" @click="submit">确认</el-button>
      </template>

    </el-dialog>
  </div>

</template>

<script>
export default {
  name: "EditDialogBtn",
  props: {
    title: String,
    width: String,
    btnType: String,
    btnMessage: {
      type: String,
      require: true
    },
    dialogBeforeOpen: Function,
    formFunction: Function,
    submitSuccessMessage: String,
    model: Object,
  },
  data() {
    return {
      dialogVisible: false
    }
  },
  methods: {
    closeDialog() {
      this.dialogVisible = false
      this.$emit('dialog-closed')
    },
    async showDialog() {
      // if (this.dialogBeforeOpen) {
      //   await this.dialogBeforeOpen()
      // }
      await this.$emit('dialog-before-open')
      this.dialogVisible = true
      this.$emit('dialog-opened')
    },
    reset() {
      this.$refs.dialogForm.reset()
    },
    submit() {
      if (this.formFunction) {
        this.formFunction(this.model)
          .then(() => {
            if (this.submitSuccessMessage) {
              this.$baseMessage(this.submitSuccessMessage, 'success')
            }
            this.closeDialog()
            this.$emit('submit-success')
          })
      }
    }
  }
}
</script>

<style scoped>

</style>
