<template>
  <div class="common-container">
    <custom-form
      ref="form"
      :form-config="formConfig"
      :model="kanbanData"
      :rules="kanbanFormRules"
      label-width="120px"
      footer-align="center"
      submit-text="保存"
      :reset-text="false"
      :on-submit="save"
      @submit-success="submitSuccess"
    >
      <template #actions>
        <el-button @click="toKanbanList">取消</el-button>
      </template>
      <template #productionLineSchedule>
        <custom-table
          toolbar
          :columns="productionLineScheduleTableColumns"
          :data="kanbanData.productionLineSchedule"
          :show-operation="false"
        >
          <template #title>
            <!-- <el-button
              type="primary"
              @click="showAddProductionLineScheduleDialog"
            >
              新增
            </el-button> -->
            <el-button
              type="primary"
              @click="showAddProductionLineScheduleDialog"
            >
              引用
            </el-button>
          </template>
        </custom-table>
      </template>
      <!--机种选择-->
      <template #machineTypeId>
        <machine-type-select @onSelect="handleMachineTypeSelected">
          <el-input v-model="kanbanData.machineTypeName"></el-input>
        </machine-type-select>
      </template>
    </custom-form>
    <el-dialog
      :title="productionLineScheduleTitle"
      width="400px"
      @close="productionLineScheduleClose"
      v-if="productionLineScheduleDialogVisible"
      :visible.sync="productionLineScheduleDialogVisible"
    >
      <custom-form
        :model="productionLineScheduleFormData"
        :form-config="productionLineScheduleFormConfig"
        :rules="productionLineScheduleFormRules"
        :column="1"
        label-width="100px"
        :on-submit="submitProductionLineSchedule"
        @submit="productionLineScheduleClose"
        ref="productionLineScheduleForm"
      >
        <template #productionLineId>
          <el-select
            v-model="productionLineScheduleFormData.productionLineId"
            filterable
            style="width: 100%"
          >
            <el-option
              v-for="item in productionLineList"
              :key="item.productionLineId"
              :label="item.name"
              :value="item.productionLineId"
            />
          </el-select>
        </template>
        <template #procedureId>
          <el-select
            v-model="productionLineScheduleFormData.procedureId"
            filterable
            style="width: 100%"
          >
            <el-option
              v-for="item in procedureList"
              :key="item.code"
              :label="`${item.code}${item.name}`"
              :value="item.code"
            />
          </el-select>
        </template>
      </custom-form>
    </el-dialog>
  </div>
</template>

<script>
  import MachineTypeSelect from '@/views/select/MachineTypeSelect'
  import { listAvailableByMachineType as listEquipByMachineType } from '@/api/equipment'

  const updateOperation = 'update'
  // const addOperation = 'add'
  export default {
    name: 'TcoBoardEdit',
    components: { MachineTypeSelect },
    data() {
      return {
        equipmentList: [],
        procedureList: [],
        productionLineList: [],
        operation: 'add',
        kanbanId: '',
        formConfig: [
          { itemType: 'title', value: '基本信息' },
          {
            itemType: 'input',
            prop: 'kanbanDate',
            label: '单据编码'
          },
          {
            itemType: 'input',
            prop: 'machineTypeId',
            label: '机种名称',
            hasSlot: true
          },
          {
            itemType: 'datePicker',
            prop: 'kanbanDate',
            label: '看板日期',
            type: 'date',
            valueFormat: 'yyyy-MM-dd'
          },
          { itemType: 'title', value: '目标产量' },
          {
            itemType: 'input',
            prop: 'createUserNickname',
            label: '白班目标'
          },
          {
            itemType: 'input',
            prop: 'createUserNickname',
            label: '夜班目标'
          },
          { itemType: 'title', value: '产线出勤配置' },
          {
            prop: 'productionLineSchedule',
            labelWidth: '0',
            hasSlot: true,
            span: 3
          },
          { itemType: 'title', value: '其他' },
          {
            itemType: 'input',
            prop: 'createUserNickname',
            label: '创建人',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'createTime',
            label: '创建时间',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'updateUserNickname',
            label: '修改人',
            disabled: true
          },
          {
            itemType: 'input',
            prop: 'updateTime',
            label: '修改时间',
            disabled: true
          }
        ],
        kanbanFormRules: {
          machineTypeId: [
            { required: true, message: '请选择机种', trigger: 'change' }
          ],
          kanbanDate: [
            { required: true, message: '请选择看板日期', trigger: 'blur' }
          ]
        },
        kanbanData: {
          equipmentYieldWarning: [],
          kanbanDate: '',
          machineTypeId: '',
          machineTypeName: '',
          statisticsEndTime: '',
          statisticsStartTime: '',
          productionLineSchedule: [
            { shift: '白班', productionLineName: '' },
            { shift: '夜班', productionLineName: '' }
          ]
        },
        // 新增产线表单
        productionLineScheduleDialogVisible: false,
        productionLineScheduleTitle: '新增产线',
        currentProductionLineScheduleIndex: -1,
        productionLineScheduleFormConfig: [
          {
            itemType: 'select',
            prop: 'productionLineId',
            label: '选择班次'
          },
          {
            itemType: 'input',
            prop: 'shift',
            label: '班长'
          },
          {
            itemType: 'input',
            prop: 'procedureId',
            label: '技术员'
          },
          {
            itemType: 'input',
            prop: 'humanEfficiency',
            label: '应出勤'
          },
          {
            itemType: 'input',
            prop: 'manpower',
            label: '实际出勤'
          },
          { itemType: 'input', prop: 'leader', label: '借入人数' },
          { itemType: 'input', prop: 'leader', label: '借出人数' },
          { itemType: 'input', prop: 'leader', label: '请假/旷工' }
        ],
        productionLineScheduleFormData: {
          productionLineId: '',
          shift: '',
          procedureId: '',
          humanEfficiency: '',
          manpower: '',
          leader: ''
        },
        productionLineScheduleFormRules: {
          productionLineId: [
            { required: true, message: '请选择班次', trigger: 'blur' }
          ],
          shift: [{ required: true, message: '请输入班长', trigger: 'blur' }],
          procedureId: [
            { required: true, message: '请输入技术员', trigger: 'blur' }
          ],
          humanEfficiency: [
            { required: true, message: '应出勤必填', trigger: 'blur' }
          ],
          manpower: [
            { required: true, message: '实际出勤必填', trigger: 'blur' }
          ],
          leader: [
            { required: true, message: '借入人数必填', trigger: 'blur' }
          ],
          leader: [
            { required: true, message: '借出人数必填', trigger: 'blur' }
          ],
          leader: [
            { required: true, message: '请假/旷工必填', trigger: 'blur' }
          ]
        },
        productionLineScheduleTableColumns: [
          { label: '班次', prop: 'shift', width: 80 },
          {
            label: '班长',
            prop: 'productionLineName',
            editable: 'input',
            placeholder: '请输入'
          },
          {
            label: '技术员',
            prop: 'humanEfficiency',
            editable: 'input',
            placeholder: '请输入'
          },
          {
            label: '应出勤',
            prop: 'manpower',
            editable: 'input',
            placeholder: '请输入'
          },
          {
            label: '实际出勤',
            prop: 'leader',
            editable: 'input',
            placeholder: '请输入'
          },
          {
            label: '借入人数',
            prop: 'leader',
            editable: 'input',
            placeholder: '请输入'
          },
          {
            label: '借出人数',
            prop: 'leader',
            editable: 'input',
            placeholder: '请输入'
          },
          {
            label: '请假/旷工',
            prop: 'leader',
            editable: 'input',
            placeholder: '请输入'
          }
        ]
      }
    },
    computed: {},
    watch: {
      'kanbanData.machineTypeId': {
        immediate: true,
        handler(newVal, oldVal) {
          if (newVal !== oldVal) {
            // 获取可用设备
            if (newVal) {
              listEquipByMachineType(newVal).then((res) => {
                this.equipmentList = res.data
              })
              this.initProductionLine(newVal)
            } else {
              this.equipmentList = []
              this.productionLineList = []
            }
          }
        }
      }
    },
    mounted() {
      this.operation = this.$route.query.operation
      this.kanbanId = this.$route.query.kanbanId
      if (!this.operation) {
        this.toKanbanList()
        return
      }
      if (this.operation === updateOperation) {
        if (this.kanbanId) {
          this.intiKanbanData(this.kanbanId)
        } else {
          this.toKanbanList()
          return
        }
      }
      // 初始化工序列表
      this.initWorkProcedure()
    },
    methods: {
      intiKanbanData(kanbanId) {},
      save(kanbanData) {
        // 处理参数
      },
      submitSuccess(formData) {
        this.$baseMessage('保存成功', 'success')
        this.toKanbanList()
      },
      initWorkProcedure() {},
      handleMachineTypeSelected(val) {
        this.kanbanData.machineTypeId = val.machineTypeId
        this.kanbanData.machineTypeName = val.name
      },
      toKanbanList() {
        this.$router.push('/kanban/list')
      },
      showAddProductionLineScheduleDialog() {
        this.productionLineScheduleTitle = '新增产线出勤配置'
        this.currentProductionLineScheduleIndex = -1
        this.showProductionLineScheduleDialog()
      },
      showProductionLineScheduleDialog() {
        this.productionLineScheduleDialogVisible = true
      },
      productionLineScheduleClose() {
        this.$refs.productionLineScheduleForm.reset()
        this.productionLineScheduleDialogVisible = false
      },
      // 产线配置方法
      submitProductionLineSchedule(productionLineSchedule) {
        productionLineSchedule.productionLineName =
          this.productionLineList.find(
            (item) =>
              item.productionLineId === productionLineSchedule.productionLineId
          ).name
        console.log('-> productionLineSchedule', productionLineSchedule)
        if (this.currentProductionLineScheduleIndex === -1) {
          this.kanbanData.productionLineSchedule.push(
            Object.assign({}, productionLineSchedule)
          )
        } else {
          Object.assign(
            this.kanbanData.productionLineSchedule[
              this.currentProductionLineScheduleIndex
            ],
            productionLineSchedule
          )
        }
        this.$refs['form'].validateField(['productionLineSchedule'])
        return Promise.resolve()
      }
    }
  }
</script>

<style scoped></style>
