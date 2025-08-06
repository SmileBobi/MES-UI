<template>
  <div class="uml-wrapper">
    <el-progress
      v-if="workReport"
      :percentage="percent"
      :color="customColor"
      :format="format"
      :text-inside="true"
      :stroke-width="76"
    ></el-progress>
    <flex v-else inline justify="center" align-items="center" style="font-size: 12px;background-color: #e4e4e4">
      {{ procedureName }}
    </flex>
  </div>
</template>

<script>
export default {
  props: {
    percent: {type: Number, required: true},
    workReport: {type: Boolean, required: true},
    procedureName: {type: String, required: true}
  },
  data() {
    return {
      customColor: 'rgb(144 241 11)',
    }
  },
  computed: {},
  methods: {
    format() {
      return this.procedureName + this.percent + '%';
    }
  }
}
</script>

<style scoped>
.uml-wrapper {
  width: calc(100% - 4px);
  height: 100%;
  border: 2px solid #000000;
  box-sizing: border-box;
}

>>> .el-progress-bar__outer {
  border-radius: 0;
  background-color: #c0c4cc;
}

>>> .el-progress-bar__inner {
  border-radius: 0;
}

>>> .el-progress-bar__innerText {
  color: black;
}
</style>
