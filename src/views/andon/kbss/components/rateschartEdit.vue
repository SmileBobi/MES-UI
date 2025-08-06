<template>
  <div>
    <el-form label-width="80px">
      <el-form-item
        v-for="(item, index) in modelOutputHandleReq.machineTypes"
        :label="'机种' + (index + 1)"
        :key="item.key"
      >
        <el-select
          v-model="item.machineTypeId"
          placeholder="请选择"
          filterable=""
        >
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
      </el-form-item>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button @click="onClose()">取 消</el-button>
      <el-button type="primary" @click="onSubmit()">确 定</el-button>
    </span>
  </div>
</template>
<script>
  import { allMachineType } from '@/api/machineType'
  import { productAchievementRateTrendHandle } from '@/api/andon/kbss'
  export default {
    data() {
      return {
        modelOutputHandleReq: {
          machineTypes: [
            {
              machineTypeId: '',
              name: ''
            },
            {
              machineTypeId: '',
              name: ''
            },
            {
              machineTypeId: '',
              name: ''
            }
          ]
        },
        options: []
      }
    },
    methods: {
      getMachuineData(data) {
        this.modelOutputHandleReq = {
          machineTypes: [
            {
              machineTypeId: '',
              name: ''
            },
            {
              machineTypeId: '',
              name: ''
            },
            {
              machineTypeId: '',
              name: ''
            }
          ]
        }
        allMachineType().then((res) => {
          this.options = res.data.map((item) => {
            return {
              label: item.name,
              value: item.machineTypeId
            }
          })
          console.log(data)
          data.forEach((item, i) => {
            this.modelOutputHandleReq.machineTypes[i].machineTypeId =
              item.machineTypeId
            this.modelOutputHandleReq.machineTypes[i].name = item.name
          })
        })
      },
      onSubmit() {
        this.modelOutputHandleReq.machineTypes.forEach((item, index) => {
          this.options.forEach((j) => {
            if (item.machineTypeId == j.value) {
              item.name = j.label
            }
          })
          if (item.machineTypeId == '') {
            this.modelOutputHandleReq.machineTypes.splice(index, 1)
          }
        })
        productAchievementRateTrendHandle(this.modelOutputHandleReq).then(
          () => {
            this.onClose()
          }
        )
      },
      onClose() {
        this.$emit('close')
      }
    }
  }
</script>
<style lang="scss" scoped>
  .dialog-footer {
    width: 100%;
    text-align: right;
    display: inline-block;
  }
</style>
