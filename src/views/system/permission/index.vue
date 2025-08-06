<template>
  <div class="common-container">
    <el-button @click="addBtnClick">添加</el-button>
    <el-table
      :data="tableData"
      style="width: 100%;margin-bottom: 20px;"
      row-key="permissionId"
      border
      default-expand-all
      :tree-props="{children: 'children', hasChildren: 'hasChildren'}">
      <el-table-column
        prop="permissionId"
        label="编号"
        width="180">
      </el-table-column>
      <el-table-column
        prop="name"
        label="权限名称"
        width="180">
      </el-table-column>
      <el-table-column
        prop="identification"
        label="路径">
      </el-table-column>
    </el-table>
    <el-dialog
      title="添加权限"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :visible.sync="dialogVisible"
      @open="dialogOpen"
      @close="dialogClose"
      width="40%"
    >
      <el-form ref="elForm" :rules="permissionRules" :model="permissionData" label-width="100px">
        <el-form-item label="父级编号" v-show="false" prop="parentId">
          <el-input v-model="permissionData.parentId"></el-input>
        </el-form-item>
        <el-form-item label="上级权限" prop="parentTitle">
          <el-select v-model="permissionData.parentTitle" placeholder="请选择" style="width: 100%;">
            <el-option style="height: auto" :value="permissionData.parentId" :title="permissionData.parentTitle">
              <el-tree style="width: 100% ;" :data="operationsTree"
                       node-key="permissionId"
                       ref="treeForm"
                       highlight-current
                       :props="defaultProps" @node-click="handleNodeClick"></el-tree>
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="权限类型" prop="type">
          <el-select style="width: 100% ;" v-model="permissionData.type" placeholder="请选择活动区域">
            <el-option style="padding: 0 20px" label="目录" value="0"></el-option>
            <el-option style="padding: 0 20px" label="菜单" value="1"></el-option>
            <el-option style="padding: 0 20px" label="按钮" value="2"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="权限名称" prop="name">
          <el-input v-model="permissionData.name"></el-input>
        </el-form-item>
        <el-form-item label="权限标识" prop="identification">
          <el-input v-model="permissionData.identification"></el-input>
        </el-form-item>
        <el-form-item label="权限路径" prop="path" v-if="permissionData.type!=='0'">
          <el-input v-model="permissionData.path"></el-input>
        </el-form-item>

      </el-form>
      <span slot="footer" class="dialog-footer">
    <el-button @click="dialogVisible = false">取 消</el-button>
    <el-button type="primary" @click="submit">确 定</el-button>
  </span>
    </el-dialog>
  </div>
</template>

<script>
import {getTree, add} from "@/api/system/permission"

export default {
  name: "Permission",
  data() {
    return {
      tableData: [],
      dialogVisible: false,
      defaultProps: {
        children: 'children',
        label: 'name',
        id: 'permissionId'
      },
      operationsTree: [
        {
          permissionId: "0",
          parentId: "0",
          name: "顶级菜单",
          path: "",
          type: "1",
          identification: "",
          children: []
        }
      ],
      nodeTitle: '',
      nodeVal: '',
      permissionData: {
        name: '',
        type: '0',
        parentId: '',
        parentTitle: '',
        identification: '',
        path: '',
      },
      permissionRules: {
        parentId: [
          {required: true, message: '上级目录不能为空', trigger: 'blur'}
        ],
        parentTitle: [
          {required: true, message: '上级目录不能为空', trigger: 'blur'}
        ],
        name: [
          {required: true, message: '名称不能为空', trigger: 'blur'}
        ],
        identification: [
          {required: true, message: '权限标识不能为空', trigger: 'blur'}
        ],
        type: [
          {required: true, message: '请选择权限类型', trigger: 'blur'}
        ],
        path: [
          {required: true, message: '请输入权限路径', trigger: 'blur'}
        ],
      },
      permissionType: [
        {label: '目录', value: '0'},
        {label: '菜单', value: '1'},
        {label: '按钮', value: '2'},
        {label: '链接', value: '3'}
      ]
    }
  },
  mounted() {
    this.getPermissionTree()
  }
  ,
  methods: {
    submit() {
      this.$refs.elForm.validate(valid => {
        if (valid) {
          add(this.permissionData).then(() => {
            this.getPermissionTree()
          })
        }
      })
    }
    ,
    handleNodeClick(data) {
      this.permissionData.parentId = data.permissionId
      this.permissionData.parentTitle = data.name
      this.$refs.treeForm.setCheckedKeys([data.permissionId]);
    }
    ,
    getPermissionTree() {
      getTree().then(res => {
        this.tableData = res.data
        this.operationsTree = this.operationsTree.concat(res.data);

      })
    }
    ,
    addBtnClick() {
      this.dialogVisible = true
    }
    ,
    dialogOpen() {
    }
    ,
    dialogClose() {
      this.$refs.elForm.resetFields();
    }
    ,
  }
}
</script>

<style scoped>
.el-scrollbar .el-scrollbar__view .el-select-dropdown__item {
  height: auto;
  max-height: 274px;
  padding: 0;
  overflow: hidden;
  overflow-y: auto;
}

/deep/ .el-tree-node.is-current > .el-tree-node__content {
  background-color: #a7edf3 !important;
}
</style>
