<template>
  <div>
    <curd-page
      :table-columns="tableColumns"
      :query-function="pageQuery"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      ref="curdPage"
      checkbox
      @onSelect="handleSelectionChange"
    >
      <template #more-actions>
        <printer
          :isEditPrintNum="true"
          :editPrintNumToDefalut="printNum"
          style="margin-left: 10px"
          :isShow="true"
          :print-data="printData"
          :print-disable="printDisable"
          :print-type="printType"
        />
      </template>
      <template #more-operations="scope">
        <el-button
          @click.native.stop="labelDelFun(scope.row)"
          v-permissions="'LabelDelBtn'"
        >
          删除
        </el-button>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import Printer from '@/components/Printer'
  import { pageQuery, del } from '@/api/factoryLabel'
  import dayjs from 'dayjs'
  import { detail } from '@/api/material/material'
  import FilterSelect from '@/components/FilterSelect'
  import { getDetailByFactoryMaterialNumber } from '@/api/mesCustomMaterialComparison'
  export default {
    name: 'PrintFactoryLabelList',
    components: { Printer },
    data() {
      return {
        printNum: 1,
        pageQuery: pageQuery,
        printDisable: true,
        queryFormData: {
          packageCode: '',
          customId: '',
          factoryMaterialNumber: '',
          productionDate: '',
          createUser: ''
        },
        tableColumns: [
          { label: '序号', type: 'index' },
          { label: '包装箱号', prop: 'packageCode', width: 200 },
          { label: '客户', prop: 'customId' },
          { label: '厂内料号', prop: 'factoryMaterialNumber' },
          { label: '客户料号', prop: 'customMaterialNumber' },
          // { label: '设备编码', prop: 'equipmentId' },
          { label: 'DC', prop: 'dc' },
          { label: '线别', prop: 'productionLine' },
          { label: '生产日期', prop: 'productionDate' },
          { label: '数量', prop: 'quantity' },
          { label: '打印时间', prop: 'createTime' },
          { label: '打印人', prop: 'createUser' }
        ],
        labelPrintData: {
          customId: '',
          factoryMaterialNumber: '',
          customMaterialNumber: '',
          today: '',
          quantity: '',
          packageNumber: '',
          productionLine: '',
          dc: ''
        },
        isProject: ''
      }
    },

    computed: {
      queryFormConfig() {
        return [
          { itemType: 'input', prop: 'packageCode', placeholder: '包装箱号' },
          { itemType: 'input', prop: 'customId', placeholder: '客户' },
          {
            itemType: 'input',
            prop: 'factoryMaterialNumber',
            placeholder: '厂内料号'
          },
          {
            itemType: 'input',
            prop: 'customMaterialNumber',
            placeholder: '客户料号'
          },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '打印开始时间',
            endPlaceholder: '打印结束时间'
          },
          { itemType: 'input', prop: 'createNickname', placeholder: '打印人' }
        ]
      },

      printType() {
        if (this.isProject === '否') {
          return 'packageLabelTcoNoProject'
        }
        return 'packageLabelTco'
      },
      printData() {
        return {
          customId: this.labelPrintData.customId,
          factoryMaterialNumber: this.labelPrintData.factoryMaterialNumber,
          customMaterialNumber: this.labelPrintData.customMaterialNumber,
          productionLine: this.labelPrintData.productionLine,
          today: this.labelPrintData.today,
          quantity: this.labelPrintData.quantity,
          dc: this.labelPrintData.dc,
          packageNumber: this.labelPrintData.packageNumber
        }
      }
    },
    mounted() {},
    methods: {
      labelDelFun(row) {
        this.$confirm('是否删除该条数据', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            let data = {
              packageCode: row.packageCode
            }
            del(data)
              .then((res) => {
                if (res && res.success) {
                  this.$refs['curdPage'].query(this.queryFormData)
                  this.$message({
                    type: 'success',
                    message: '操作成功!'
                  })
                }
              })
              .catch((err) => {
                this.$message.error(err.message)
              })
          })
          .catch(() => {
            this.$message({
              type: 'info',
              message: '已取消操作'
            })
          })
      },

      handleSelectionChange(val) {
        console.log(val)
        this.selectedMaterial = val
        if (this.selectedMaterial.length == 1) {
          let data = {
            materialCode: val[0].factoryMaterialNumber
          }
          detail(data).then((res) => {
            console.log(res)
            this.isProject = res.data.isProject
            this.labelPrintData.customId = val[0].customId
            this.labelPrintData.factoryMaterialNumber =
              val[0].factoryMaterialNumber
            this.labelPrintData.customMaterialNumber =
              val[0].customMaterialNumber
            this.labelPrintData.productionLine = val[0].productionLine
            this.labelPrintData.today = dayjs(val[0].productionDate).format(
              'YYYY-MM-DD'
            )
            this.labelPrintData.quantity = val[0].quantity
            this.labelPrintData.packageNumber = val[0].packageCode
            this.labelPrintData.dc = val[0].dc
            this.printDisable = false
          })
        } else if (this.selectedMaterial.length > 1) {
          this.$message.warning('请选择一条数据进行打印！')
          this.printDisable = true
        } else {
          this.printDisable = true
        }
      }
    }
  }
</script>

<style scoped>
  .el_col_import {
    margin-left: 10px;
  }
</style>
