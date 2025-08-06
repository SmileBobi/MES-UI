<template>
  <div>
    <curd-page
      ref="pageRef"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :add-form-config="addFormConfig"
      :add-form-data="addFormData"
      :add-form-rules="addFormRules"
      :add-function="addFunction"
      :update-form-config="updateFormConfig"
      :update-form-rules="updateFormRules"
      :update-function="editFunction"
      :details-form-config="detailsFormConfig"
      :del-function="delRow"
      :checkbox="true"
      @onSelect="checkboxSelect"
      :update-btn-is-clickable="updateIsClick"
    >
      <template #more-operations="scope">
        <el-button @click="handleRoleClick(scope.row)">授权角色</el-button>
      </template>
      <template #more-actions>
        <batch-handler
          :batch-handle-fun="batchHandleFun"
          :selected-data="selected"
          :is-edit-password="true"
          :is-review="true"
          @curdQuery="curdQuery"
          identifying="userId"
        ></batch-handler>
      </template>
    </curd-page>
    <el-dialog
      title="角色分配"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :visible.sync="roleDialogVisible"
      @close="dialogClose()"
      width="25%"
    >
      <el-form
        ref="roleForm"
        :model="userRoleData"
        :rules="roleRules"
        size="medium"
        label-width="80px"
      >
        <el-form-item label="用户编号" prop="userId">
          <el-input v-model="userRoleData.userId"></el-input>
        </el-form-item>
        <el-form-item label="用户呢称" prop="nickName">
          <el-input v-model="userRoleData.nickname"></el-input>
        </el-form-item>
        <el-form-item label="角色" prop="ids">
          <el-select
            v-model="userRoleData.roles"
            multiple
            lpaceholder="请选择"
            :style="{ width: '100%' }"
          >
            <el-option
              v-for="item in roleOption"
              :key="item.roleId"
              :label="item.name"
              :disabled="item.name === '系统管理员'"
              :value="item.roleId"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" size="small" @click="roleSubmit">
          确定
        </el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import {
    pageQuery,
    add,
    edit,
    del,
    authorizationRole,
    batchHandle
  } from '@/api/system/user'
  import { getUserBindRole, getRoleList } from '@/api/system/role'

  export default {
    name: 'UserList',
    data() {
      return {
        selected: [],
        roleOption: [],
        userRoleData: {
          userId: '',
          nickname: '',
          roles: []
        },
        roleRules: {
          userId: [
            {
              required: true,
              message: '请选择用户',
              trigger: 'blur'
            }
          ],
          nickname: [
            {
              required: true,
              message: '请选择用户',
              trigger: 'blur'
            }
          ],
          roles: [
            {
              required: true,
              message: '请选择角色',
              trigger: 'blur'
            }
          ]
        },
        roleDialogVisible: false,
        pageQueryFunction: pageQuery,
        addFunction: add,
        editFunction: edit,
        batchHandleFun: batchHandle,
        queryFormData: {
          userId: '',
          nickname: '',
          phone: '',
          status: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'userId', placeholder: '编号' },
          { itemType: 'input', prop: 'nickname', placeholder: '用户名称' },
          { itemType: 'input', prop: 'phone', placeholder: '移动电话' },
          {
            itemType: 'select',
            prop: 'status',
            placeholder: '审核状态',
            enum: 'REVIEW_STATUS'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ],
        tableColumns: [
          { label: '用户编号', prop: 'userId', width: 100 },
          { label: '用户名称', prop: 'nickname', width: 120 },
          { label: '移动电话', prop: 'phone', width: 120 },
          { label: '状态', prop: 'statusDesc', width: 120 },
          { label: '创建时间', prop: 'createTime' }
        ],
        addFormData: {
          nickname: '',
          phone: ''
        },
        addFormConfig: [
          { itemType: 'input', prop: 'nickname', label: '用户姓名' },
          { itemType: 'input', prop: 'phone', label: '移动电话' }
        ],
        addFormRules: {
          nickname: [
            { required: true, message: '用户姓名不能为空', trigger: 'blur' },
            { max: 5, message: '用户姓名不能超过五位', trigger: 'blur' }
          ],
          phone: [
            { required: true, message: '移动电话不能为空', trigger: 'blur' },
            { max: 11, message: '移动电话不能超过  11位', trigger: 'blur' }
          ]
        },
        updateFormConfig: [
          {
            itemType: 'input',
            prop: 'userId',
            label: '用户编号',
            disabled: true
          },
          { itemType: 'input', prop: 'nickname', label: '用户姓名' },
          { itemType: 'input', prop: 'phone', label: '移动电话' }
        ],
        detailsFormConfig: [
          {
            itemType: 'input',
            prop: 'userId',
            label: '用户编号',
            disabled: true
          },
          { itemType: 'input', prop: 'nickname', label: '用户姓名' },
          { itemType: 'input', prop: 'phone', label: '移动电话' }
        ],
        updateFormRules: {
          nickname: [
            { required: true, message: '用户姓名不能为空', trigger: 'blur' },
            { max: 5, message: '用户姓名不能超过五位', trigger: 'blur' }
          ],
          userId: [
            { required: true, message: '用户编号不能为空', trigger: 'blur' }
          ],
          phone: [
            { required: true, message: '移动电话不能为空', trigger: 'blur' },
            { max: 11, message: '移动电话不能超过  11位', trigger: 'blur' }
          ]
        }
      }
    },
    mounted() {
      this.getRoles()
    },
    methods: {
      updateIsClick: function (val) {
        let element = this.$enum.getEnumList('REVIEW_STATUS')
        return element && element[0].value === val.status
      },
      curdQuery() {
        this.$refs.pageRef.query()
      },
      checkboxSelect(data) {
        this.selected = data
        console.log('check:', data)
      },
      dialogClose() {
        this.$refs['roleForm'].resetFields()
      },
      getRoles() {
        getRoleList().then((data) => {
          this.roleOption = data.data
        })
      },
      roleSubmit() {
        this.$refs['roleForm'].validate((valid) => {
          if (!valid) return
          authorizationRole({
            userId: this.userRoleData.userId,
            roles: this.userRoleData.roles
          }).then(() => {
            this.roleDialogVisible = false
            this.query()
          })
        })
      },
      delRow(data) {
        let param = {
          userId: data.userId
        }
        return del(param)
      },
      handleRoleClick(row) {
        this.roleDialogVisible = true
        this.$nextTick(() => {
          getUserBindRole(row.userId).then((data) => {
            console.log(data)
            this.userRoleData = {
              roles: data.data,
              userId: row.userId,
              nickname: row.nickname
            }
          })
        })
      }
    }
  }
</script>

<style scoped></style>
