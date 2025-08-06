<template>
  <div class="custom-container">
    <h1>测试导入</h1>
    <h3>下拉菜单</h3>
    <el-dropdown>
      <span class="el-dropdown-link">
        下拉菜单<i class="el-icon-arrow-down el-icon--right"></i>
      </span>
      <el-dropdown-menu slot="dropdown">
        <custom-upload identifier="test-import">
          <el-dropdown-item>导入</el-dropdown-item>
        </custom-upload>
      </el-dropdown-menu>
    </el-dropdown>

    <h3>按钮</h3>
    <custom-upload identifier="test-import">
      <el-button>导入</el-button>
    </custom-upload>

    <h1>图片上传预览</h1>
    <el-image src="file/7522a8a4e3584136b99de39286c21d1a.jpg"></el-image>

  </div>
</template>

<script>
export default {
  name: "TestImport"
}
</script>

<style scoped>

</style>
