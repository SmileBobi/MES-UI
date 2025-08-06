<template>
  <el-dialog title="预警设置"
             visible
             width="400px"
             @close='closeDialog'>
    <flex inline align-items="center">
      <flex-item>监控冶具：</flex-item>
      <flex-item>
        <el-select v-model="options"
                   multiple
                   collapse-tags>
          <el-option v-for="gauge in gaugeList"
                     :key="gauge.gaugeCode"
                     :label="gauge.gaugeName + '-' + gauge.gaugeCode"
                     :value="gauge.gaugeCode"></el-option>
        </el-select>
      </flex-item>
    </flex>

    <template #footer>
      <el-button type="primary" @click="submit">确定</el-button>
      <el-button @click="cancel">取消</el-button>
    </template>

  </el-dialog>
</template>

<script>
import {listAvailableGauge} from "@/api/gauge";

export default {
  name: "GaugeSettings",
  props: {
    selectedGaugeCodes: {type: Array}
  },
  data() {
    return {
      gaugeList: [],
      options: []
    }
  },
  methods: {
    async listAvailable() {
      await listAvailableGauge().then(res => {
        this.gaugeList = res.data
      })
    },
    submit() {
      this.$emit('submit', this.options)
    },
    cancel() {
      this.$emit('cancel')
    },
    closeDialog() {
      this.$emit('cancel')
    }
  },
  async mounted() {
    await this.listAvailable()
    this.options = this.selectedGaugeCodes
  }
}
</script>

<style scoped>

</style>
