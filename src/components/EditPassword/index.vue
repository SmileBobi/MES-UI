<template>
  <el-dialog
    title="修改密码"
    :modal="false"
    :close-on-click-modal='false'
    :close-on-press-escape='false'
    :visible.sync="dialogVisible"
    @close="close"
    width="30%"
  >
    <custom-form
      label-width="80px"
      ref="editPassRef"
      :column='1'
      :footer="false"
      :form-config="editFormConfig"
      :model="editFormData"
      :rules="editRules"
    >
    </custom-form>
    <span slot="footer" class="dialog-footer">
    <el-button @click="cancel">取 消</el-button>
    <el-button type="primary" @click="editPassword">确 定</el-button>
  </span>
  </el-dialog>
</template>

<script>
import {recordRoute} from "@/config/setting.config";

export default {
  name: "EditPassword",
  props: {
    show: {type: Boolean, required: true}
  },
  computed: {
    dialogVisible: {
      get() {
        return this.show
      },
      set(val) {
        this.$emit('updateVisible', val)
      }
    }
  },
  data() {
    const validatePass = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请输入密码'));
      } else {
        if (this.editFormData.checkPass !== '') {
          this.$refs.editPassRef.$refs.customForm.validateField('checkPass');
        }
        callback();
      }
    };
    const validatePass2 = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请输入确定输入密码'));
      } else if (value !== this.editFormData.pass) {
        callback(new Error('两次输入密码不一致!'));
      } else {
        callback();
      }
    };
    return {
      showEdit: this.show,
      editFormData: {
        oldPassword: '',
        pass: '',
        checkPass: '',
      },
      editFormConfig: [
        {itemType: 'input', prop: 'oldPassword', label: '原密码', type: 'password'},
        {itemType: 'input', prop: 'pass', label: '密码'},
        {itemType: 'input', prop: 'checkPass', label: '确定密码'},
      ],
      editRules: {
        oldPassword: [
          {required: true, message: '原密码不能为空', trigger: 'blur'}
        ],
        pass: [
          {required: true, validator: validatePass, trigger: 'blur'},
        ],
        checkPass: [{required: true, validator: validatePass2, trigger: 'blur'}
        ],
      },
    }
  },
  methods: {
    close() {
      this.$refs.editPassRef.$refs.customForm.resetFields()
    },
    cancel() {
      this.$emit('updateVisible', false)
    },
    editPassword() {
      this.$refs.editPassRef.$refs.customForm.validate((valid) => {
        if (valid) {
          let result = this.$store.dispatch('user/editPassword', {
            oldPassword: this.editFormData.oldPassword,
            newPassword: this.editFormData.pass
          })
          if (result) {
            this.$emit('updateVisible', false)
            this.$message.success("修改成功！")
            this.$store.dispatch('user/logout')
            if (recordRoute) {
              const fullPath = this.$route.fullPath
              this.$router.push(`/login?redirect=${fullPath}`)
            } else {
              this.$router.push('/login')
            }
          }
        } else {
          return false;
        }
      });
    },
  }
}
</script>

<style scoped>

</style>
