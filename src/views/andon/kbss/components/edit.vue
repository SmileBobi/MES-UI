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
  import { modelOutputTrendHandle } from '@/api/andon/kbss'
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
        console.log(data)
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
          data.forEach((item, i) => {
            this.modelOutputHandleReq.machineTypes[i].machineTypeId =
              item[0].machineTypeId
            this.modelOutputHandleReq.machineTypes[i].name = item[0].name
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
        modelOutputTrendHandle(this.modelOutputHandleReq).then((res) => {
          this.onClose()
        })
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
