<template>
  <div>
    <el-form ref="form" label-width="80px">
      <el-form-item
        v-for="(item, index) in materials"
        :label="'产品' + (index + 1)"
        :key="item.key"
      >
        <el-select
          v-model="item.data"
          placeholder="请输入名称"
          filterable
          remote
          :remote-method="remoteMethod"
          @change="selectChanelSel(index)"
          :value-key="item.value"
        >
          <el-option
            v-for="item in options"
            :key="item.label"
            :label="item.label"
            :value="item"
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
  import { productOutputHandle, queryAllByName } from '@/api/andon/kbss'
  export default {
    data() {
      return {
        materials: [
          {
            code: '',
            name: '',
            data: {}
          }
        ],
        options: []
      }
    },
    methods: {
      echoData(data) {
        console.log(data)
        this.materials = []
        if (data.length > 0) {
          data.forEach((item) => {
            this.materials.push({
              code: item[0],
              name: item[1],
              data: {
                label: item[0],
                value: item[1]
              }
            })
            this.remoteMethod(item[0])
          })
        }
      },
      remoteMethod(query) {
        if (query !== '') {
          setTimeout(() => {
            let data = {
              materialCode: query
            }
            queryAllByName(data).then((res) => {
              this.options = res.data.map((item) => {
                return {
                  label: item.code,
                  value: item.name
                }
              })
            })
          }, 500)
        } else {
          this.options = []
        }
      },
      selectChanelSel(i, e) {
        let packName = ''
        this.options.forEach((item) => {
          if (item.code == e) {
            packName = item.name
          }
        })
        this.materials[i].name = packName
      },
      remove(item) {
        let index = this.materials.indexOf(item)
        if (index !== -1) {
          this.materials.splice(index, 1)
        }
      },
      add() {
        this.materials.push({
          code: '',
          name: ''
        })
      },
      onSubmit() {
        this.materials.forEach((item) => {
          item.code = item.data.label
          item.name = item.data.value
          delete item.data
        })
        let data = {
          materials: this.materials
        }
        console.log(this.materials)
        productOutputHandle(data).then((res) => {
          this.onClose()
        })
      },
      onClose() {
        this.materials = [
          {
            code: '',
            name: '',
            data: {}
          }
        ]
        this.options = []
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
