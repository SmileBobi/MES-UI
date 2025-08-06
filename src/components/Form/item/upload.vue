<template>
  <el-upload
    action="fm-service/fm/createImportTask"
    :data="uploadParam"
    ref="upload"
    nam="file"
    :auto-upload="false"
    :multiple="false"
    :file-list="fileList"
    :show-file-list="false"
    :on-success="handleSuccess"
    :on-change="handleFileChange"
    :on-error="handleError"
    :before-upload="handleBeforeUpload"
    :headers="{ token: token }"
    accept=".xls,.xlsx"
  >
    <el-input
      style="width: 400px"
      placeholder="请选择需要引入的文件"
      v-model="fileName"
    >
      <i slot="append" class="el-icon-plus" />
    </el-input>
  </el-upload>
</template>

<script>
  export default {
    name: 'ItemUploads',
    inheritAttrs: false,
    props: {
      form: {
        type: Object,
        default: () => {}
      }
    }
  }
</script>

<style scoped></style>
