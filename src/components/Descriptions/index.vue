<template>
  <el-descriptions v-bind="$attrs">

    <el-descriptions-item v-for="item in config"
                          :key="item.prop"
                          :label="item.label">
      <slot v-if="$scopedSlots[item.prop]" v-bind="item"/>
      <span v-else>{{ data[item.prop] }}</span>
    </el-descriptions-item>

  </el-descriptions>
</template>

<script>
export default {
  name: "Descriptions",
  props: {
    data: Object,
    config: Array,
  }
}
</script>

<style scoped>

</style>
