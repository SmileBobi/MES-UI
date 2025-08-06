<template>
  <div>
    <curd-page
      ref="rolePage"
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
      :header-action="false"
      :del-function="delRow"
    >
      <template #more-operations="scope">
        <el-button @click="handlePermissionClick(scope.row)">
          权限分配
        </el-button>
      </template>
    </curd-page>
    <el-dialog
      title="权限分配"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :visible.sync="treeDialogVisible"
      width="50%"
      @close="treeClose()"
    >
      <el-tree
        ref="tree"
        :data="tree"
        show-checkbox
        node-key="permissionId"
        :props="defaultProps"
      ></el-tree>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" size="small" @click="formSubmit">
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
    authorizationPermission
  } from '@/api/system/role'
  import { getTree, getRoleBindPermission } from '@/api/system/permission'

  export default {
    name: 'Role',
    data() {
      return {
        tree: [],
        roleId: '',
        defaultProps: {
          children: 'children',
          label: 'name',
          id: 'permissionId'
        },
        treeDialogVisible: false,
        pageQueryFunction: pageQuery,
        addFunction: add,
        editFunction: edit,
        queryFormData: {
          roleId: '',
          name: '',
          enableState: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          { itemType: 'input', prop: 'roleId', placeholder: '编号' },
          { itemType: 'input', prop: 'name', placeholder: '名称' },
          {
            itemType: 'select',
            prop: 'enableState',
            placeholder: '状态',
            enum: 'USER_ENABLE_STATE'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ],
        tableColumns: [
          { label: '编号', prop: 'roleId' },
          { label: '名称', prop: 'name' },
          { label: '设备选择', prop: 'type', enumType: 'ROLE_TYPE' },
          { label: '状态', prop: 'enableState', enumType: 'USER_ENABLE_STATE' },
          { label: '创建时间', prop: 'createTime' }
        ],
        addFormData: {
          name: '',
          password: '',
          phone: '',
          type: ''
        },
        addFormConfig: [
          { itemType: 'input', prop: 'name', label: '角色名称' },
          {
            itemType: 'select',
            prop: 'type',
            label: '设备选择',
            placeholder: '设备选择',
            enum: 'ROLE_TYPE'
          },
          { itemType: 'input', prop: 'description', label: '描述' }
        ],
        addFormRules: {
          name: [
            { required: true, message: '角色名称不能为空', trigger: 'blur' },
            { max: 12, message: '角色名称不能超过12位', trigger: 'blur' }
          ],
          type: [
            { required: true, message: '设备选择不能为空', trigger: 'blur' }
          ],
          description: [
            { required: true, message: '描述不能为空', trigger: 'blur' },
            { min: 1, max: 16, message: '描述不能超过16位', trigger: 'blur' }
          ]
        },
        updateFormConfig: [
          {
            itemType: 'input',
            prop: 'roleId',
            label: '角色编号',
            disabled: true
          },
          {
            itemType: 'select',
            prop: 'type',
            label: '设备选择',
            placeholder: '设备选择',
            enum: 'ROLE_TYPE'
          },
          { itemType: 'input', prop: 'name', label: '角色名称' },
          { itemType: 'input', prop: 'description', label: '描述' }
        ],
        updateFormRules: {
          name: [
            { required: true, message: '角色名称不能为空', trigger: 'blur' },
            { max: 12, message: '角色名称不能超过12位', trigger: 'blur' }
          ],
          type: [
            { required: true, message: '设备选择不能为空', trigger: 'blur' }
          ],
          description: [
            { required: true, message: '描述不能为空', trigger: 'blur' },
            { min: 1, max: 16, message: '描述不能超过16位', trigger: 'blur' }
          ]
        }
      }
    },
    mounted() {
      this.getDefaultTree()
    },
    methods: {
      getDefaultTree() {
        getTree().then((data) => {
          this.tree = data.data
        })
      },
      async formSubmit() {
        if (!this.roleId) {
          this.$message.error('角色编号为空')
          return
        }
        let ids = this.$refs.tree
          .getCheckedKeys()
          .concat(this.$refs.tree.getHalfCheckedKeys())
        if (ids === undefined || ids.length < 1) {
          this.$message.error('请选择授权')
          return
        }
        console.error('当前权限码：', ids)
        await authorizationPermission({
          roleId: this.roleId,
          permissions: ids
        })
          .then(() => {
            this.$refs.rolePage.query(this.queryFormData)
          })
          .finally(() => {
            this.treeDialogVisible = false
          })
      },
      handlePermissionClick(row) {
        this.treeDialogVisible = true
        this.$nextTick(() => {
          getRoleBindPermission(row.roleId).then((data) => {
            this.roleId = row.roleId
            data.data.forEach((item) => {
              console.log('set current:', item)
              this.$refs.tree.setChecked(item, true)
            })
          })
        })
      },
      treeClose() {
        this.roleId = ''
        this.$refs.tree.setCheckedKeys([])
      },
      delRow(data) {
        let param = {
          serialNumber: data.serialNumber
        }
        return del(param)
      }
    }
  }
</script>

<style scoped></style>
