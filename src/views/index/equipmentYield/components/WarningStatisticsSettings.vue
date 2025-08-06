<template>
  <el-dialog title="预警设置"
             visible
             width="400px"
             @close='closeDialog'>
    <flex inline align-items="center">
      <flex-item>监控设备：</flex-item>
      <flex-item>
        <el-select v-model="options"
                   multiple
                   collapse-tags>
          <el-option v-for="equipment in equipmentList"
                     :key="equipment.equipmentId"
                     :label="equipment.name + '-' + equipment.equipmentId"
                     :value="equipment.equipmentId"></el-option>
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
import {listCCDAvailable} from "@/api/equipment"

export default {
  name: "WarningStatisticsSettings",
  props: {
    selectedEquipmentIds: {type: Array}
  },
  data() {
    return {
      equipmentList: [],
      options: []
    }
  },
  methods: {
    async listAvailableEquipment() {
      await listCCDAvailable()
        .then(res => {
          console.log(res.data)
          this.equipmentList = res.data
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
    await this.listAvailableEquipment()
    this.options = this.selectedEquipmentIds
  }
}
</script>

<style scoped>

</style>
