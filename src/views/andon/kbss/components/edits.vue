<template>
  <div>
    <el-form ref="form" label-width="80px">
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
        <el-button
          @click.prevent="remove(item)"
          type="text"
          style="margin-left: 10px"
        >
          删除
        </el-button>
      </el-form-item>
      <el-form-item>
        <el-button @click.prevent="add()" type="text">添加</el-button>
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
  import { modelOutputHandle } from '@/api/andon/kbss'
  export default {
    data() {
      return {
        modelOutputHandleReq: {
          machineTypes: [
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
      getMachuineData(echo) {
        allMachineType().then((data) => {
          this.options = data.data.map((item) => {
            return {
              label: item.name,
              value: item.machineTypeId
            }
          })
          if (echo && echo.length > 0) {
            this.modelOutputHandleReq = {
              machineTypes: []
            }
            echo.forEach((i, index) => {
              this.add()
              this.modelOutputHandleReq.machineTypes[index].machineTypeId =
                i.machineTypeId
              this.modelOutputHandleReq.machineTypes[index].name = i.name
            })
          }
        })
      },
      remoteMethod(query) {
        if (query !== '') {
          setTimeout(() => {
            this.options = this.list.filter((item) => {
              return item.label.toLowerCase().indexOf(query.toLowerCase()) > -1
            })
          }, 200)
        } else {
          this.options = []
        }
      },
      remove(item) {
        let index = this.modelOutputHandleReq.machineTypes.indexOf(item)
        if (index !== -1) {
          this.modelOutputHandleReq.machineTypes.splice(index, 1)
        }
      },
      add() {
        this.modelOutputHandleReq.machineTypes.push({
          machineTypeId: '',
          name: ''
        })
      },
      onSubmit() {
        this.modelOutputHandleReq.machineTypes.forEach((item) => {
          this.options.forEach((j) => {
            if (item.machineTypeId == j.value) {
              item.name = j.label
            }
          })
        })
        modelOutputHandle(this.modelOutputHandleReq).then((res) => {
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
