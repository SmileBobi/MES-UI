<template>
  <div class="common-container">
    <custom-form ref="form"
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
      <!--机种选择-->
      <template #machineTypeId>
        <machine-type-select @onSelect="handleMachineTypeSelected">
          <el-input v-model="kanbanData.machineTypeName"></el-input>
        </machine-type-select>
      </template>
      <!--设备产出-->
      <template #equipmentOutput>
        <el-select v-model="kanbanData.equipmentOutput" filterable multiple style="width: 100%">
          <el-option
            v-for="item in equipmentList"
            :key="item.equipmentId"
            :label="item.name"
            :value="item.equipmentId">
          </el-option>
        </el-select>
      </template>
      <!--设备良率预警-->
      <template #equipmentYieldWarning>
        <el-select v-model="kanbanData.equipmentYieldWarning" filterable multiple style="width: 100%">
          <el-option
            v-for="item in equipmentList"
            :key="item.equipmentId"
            :label="item.name"
            :value="item.equipmentId">
          </el-option>
        </el-select>
      </template>
      <!--设备NG趋势 -->
      <template #equipmentNgTrend>
        <el-select v-model="kanbanData.equipmentNgTrend" filterable multiple style="width: 100%">
          <el-option
            v-for="item in equipmentList"
            :key="item.equipmentId"
            :label="item.name"
            :value="item.equipmentId">
          </el-option>
        </el-select>
      </template>
      <!--工序产量趋势-->
      <template #produceOutputTrend>
        <el-select v-model="kanbanData.produceOutputTrend" filterable multiple style="width: 100%">
          <el-option
            v-for="item in procedureList"
            :key="item.code"
            :label="`${item.code}${item.name}`"
            :value="item.code">
          </el-option>
        </el-select>
      </template>
      <template #produceNgYield>
        <el-select v-model="kanbanData.produceNgYield" filterable multiple style="width: 100%">
          <el-option v-for="item in procedureList" :key="item.code" :label="`${item.code}${item.name}`" :value="item.code"/>
        </el-select>
      </template>
      <!--产线排班-->
      <template #productionLineSchedule>
        <custom-table
          toolbar
          show-operation
          :columns="productionLineScheduleTableColumns"
          :data="kanbanData.productionLineSchedule">
          <template #title>
            <el-button type="primary" @click="showAddProductionLineScheduleDialog">新增产线</el-button>
          </template>
          <template #default="scope">
            <el-button type="text" @click="showEditProductionLineScheduleDialog(scope.$index, scope.row)">编辑</el-button>
            <el-button type="text"
                       @click="delRow(kanbanData.productionLineSchedule, scope.$index, 'productionLineSchedule')">删除
            </el-button>
          </template>
        </custom-table>
      </template>
      <template #productionLineStatisticsTime>
        <custom-table
          toolbar
          show-operation
          :columns="productionLineStatisticsTimeTableColumns"
          :data="kanbanData.productionLineStatisticsTime">
          <template #title>
            <el-button type="primary" @click="showAddProductionLineTimeDialog">新增时间</el-button>
          </template>
          <template #default="scope">
            <el-button type="text" @click="showEditProductionLineTitleDialog(scope.$index, scope.row)">编辑</el-button>
            <el-button type="text"
                       @click="delRow(kanbanData.productionLineStatisticsTime, scope.$index, 'productionLineStatisticsTime')">
              删除
            </el-button>
          </template>
        </custom-table>
      </template>
    </custom-form>

    <el-dialog :title="productionLineScheduleTitle" width="400px"
               @close="productionLineScheduleClose"
               v-if="productionLineScheduleDialogVisible"
               :visible.sync="productionLineScheduleDialogVisible"
    >
      <custom-form :model="productionLineScheduleFormData"
                   :form-config="productionLineScheduleFormConfig"
                   :rules="productionLineScheduleFormRules"
                   :column="1"
                   label-width="100px"
                   :on-submit="submitProductionLineSchedule"
                   @submit="productionLineScheduleClose"
                   ref="productionLineScheduleForm"
      >
        <template #productionLineId>
          <el-select v-model="productionLineScheduleFormData.productionLineId" filterable style="width: 100%">
            <el-option v-for="item in productionLineList" :key="item.productionLineId" :label="item.name"
                       :value="item.productionLineId"/>
          </el-select>
        </template>
        <template #procedureId>
          <el-select v-model="productionLineScheduleFormData.procedureId" filterable style="width: 100%">
            <el-option v-for="item in procedureList" :key="item.code" :label="`${item.code}${item.name}`" :value="item.code"/>
          </el-select>
        </template>
      </custom-form>
    </el-dialog>

    <el-dialog :title="productionLineTimeTitle" width="400px"
               @close="productionLineTimeClose"
               v-if="productionLineTimeDialogVisible"
               :visible.sync="productionLineTimeDialogVisible">
      <custom-form :model="productionLineTimeFormData"
                   :form-config="productionLineTimeFormConfig"
                   :rules="productionLineTimeFormRules"
                   :column="1"
                   label-width="100px"
                   :on-submit="submitProductionLineTime"
                   @submit="productionLineTimeClose"
                   ref="productionLineTimeForm">
        <template #startTime>
          <el-date-picker
            v-model="productionLineTimeFormData.startTime"
            :default-value="productionLineTimeDefaultStartTime"
            default-time="08:00:00"
            type="datetime"
            value-format="yyyy-MM-dd HH:mm:ss"
            placeholder="选择日期时间">
          </el-date-picker>
        </template>
      </custom-form>
    </el-dialog>

  </div>
</template>

<script>
import MachineTypeSelect from "@/views/select/MachineTypeSelect";
import {listAvailableByMachineType as listEquipByMachineType} from "@/api/equipment";
import {queryAll as workProcedureQueryAll} from "@/api/workProcedure/workProcedure";
import {add, edit, detail} from "@/api/kanban";
import {listAvailableByMachineType as listProductionLine} from '@/api/productionLine'

const updateOperation = 'update'
const addOperation = 'add'
export default {
  name: "ProductionBoardEdit",
  components: {MachineTypeSelect},
  data() {
    let self = this
    let validateTimeInStatisticsTimeInterval = (rule, value, callback) => {
      let statisticsStartTime = this.kanbanData.statisticsStartTime;
      let statisticsEndTime = this.kanbanData.statisticsEndTime;
      if (statisticsStartTime && statisticsEndTime) {
        if (this.dayjs(value[0]).isBefore(statisticsStartTime) || this.dayjs(value[1]).isAfter(statisticsEndTime)) {
          callback(new Error('超出统计时间区间'))
          return
        }
      }
      callback()
    }
    let validateTimeIsBetween = (value, timeInterval) => {
      if (!timeInterval || timeInterval.length !== 2) {
        return false
      }
      if (this.dayjs(value).isBefore(timeInterval[1]) && this.dayjs(value).isAfter(timeInterval[0])) {
        return true
      }
      return false
    }
    return {
      equipmentList: [],
      procedureList: [],
      productionLineList: [],
      operation: 'add',
      kanbanId: '',
      formConfig: [
        {itemType: 'title', value: '基本信息'},
        {itemType: 'input', prop: 'machineTypeId', label: '机种名称', hasSlot: true},
        {itemType: 'datePicker', prop: 'kanbanDate', label: '看班日期', type: 'date', valueFormat: 'yyyy-MM-dd'},
        {
          itemType: 'datePicker',
          prop: 'statisticsStartTime',
          label: '统计开始时间',
          type: 'datetime',
          'default-time': '08:00:00',
          valueFormat: 'yyyy-MM-dd HH:mm:ss'
        },
        {
          itemType: 'datePicker',
          prop: 'statisticsEndTime',
          label: '统计结束时间',
          type: 'datetime',
          'default-time': '08:00:00',
          valueFormat: 'yyyy-MM-dd HH:mm:ss'
        },
        {
          itemType: 'datePicker',
          prop: 'shiftATimeInterval',
          label: 'A班时间',
          type: 'datetimerange',
          valueFormat: 'yyyy-MM-dd HH:mm:ss',
          startPlaceholder: '开始时间',
          endPlaceholder: '结束时间',
          'default-time': ['08:00:00', '20:00:00']
        },
        {
          itemType: 'datePicker',
          prop: 'shiftBTimeInterval',
          label: 'B班时间',
          type: 'datetimerange',
          valueFormat: 'yyyy-MM-dd HH:mm:ss',
          startPlaceholder: '开始时间',
          endPlaceholder: '结束时间',
          'default-time': ['20:00:00', '08:00:00']
        },
        {itemType: 'title', value: '设备产出明细配置'},
        {itemType: 'select', prop: 'equipmentOutput', label: '选择设备', span: 3, hasSlot: true},
        {itemType: 'title', value: '不良预警'},
        {itemType: 'select', prop: 'equipmentYieldWarning', label: '选择设备', span: 3, hasSlot: true},
        {itemType: 'title', value: '设备不良趋势配置'},
        {itemType: 'select', prop: 'equipmentNgTrend', label: '选择设备', span: 3, hasSlot: true},
        {itemType: 'title', value: '工序产量趋势'},
        {itemType: 'select', prop: 'produceOutputTrend', label: '选择工序', span: 3, hasSlot: true},
        {itemType: 'title', value: '工序不良比例'},
        {itemType: 'select', prop: 'produceNgYield', label: '选择工序', span: 3, hasSlot: true},
        {itemType: 'title', value: '产线产出明细配置'},
        {prop: 'productionLineSchedule', labelWidth: '0', hasSlot: true, span: 3},
        {itemType: 'title', value: '产线时间配置'},
        {prop: 'productionLineStatisticsTime', labelWidth: '0', hasSlot: true, span: 3},
        {itemType: 'title', value: '其他'},
        {itemType: 'input', prop: 'createUserNickname', label: '创建人', disabled: true},
        {itemType: 'input', prop: 'createTime', label: '创建时间', disabled: true},
        {itemType: 'input', prop: 'updateUserNickname', label: '修改人', disabled: true},
        {itemType: 'input', prop: 'updateTime', label: '修改时间', disabled: true},
      ],
      kanbanFormRules: {
        machineTypeId: [{required: true, message: '请选择机种', trigger: 'change'}],
        kanbanDate: [{required: true, message: '请选择看板日期', trigger: 'blur'}],
        statisticsStartTime: [
          {required: true, message: '请选择统计开始时间', trigger: 'blur'}
        ],
        statisticsEndTime: [
          {required: true, message: '请选择统计结束时间', trigger: 'blur'},
          {
            validator: (rule, value, callback) => {
              if (!this.kanbanData.statisticsStartTime || this.kanbanData.statisticsStartTime === '') {
                callback()
              } else if (this.dayjs(value).isAfter(this.dayjs(self.kanbanData.statisticsStartTime))) {
                callback()
              } else {
                callback(new Error('统计结束时间必须在统计时间之后'))
              }
            }, trigger: 'change'
          }
        ],
        shiftATimeInterval: [
          {required: true, message: '请选择A班时间区间', trigger: 'blur'},
          {validator: validateTimeInStatisticsTimeInterval, trigger: 'change'},
          {
            validator: (rule, value, callback) => {
              let shiftBTimeInterval = this.kanbanData.shiftBTimeInterval;
              if (validateTimeIsBetween(value[0], shiftBTimeInterval) || validateTimeIsBetween(value[1], shiftBTimeInterval)) {
                callback(new Error('A、B班时间重叠'))
              } else {
                callback()
              }
            }, trigger: 'change'
          }
        ],
        shiftBTimeInterval: [
          {required: true, message: '请选择B班时间区间', trigger: 'blur'},
          {validator: validateTimeInStatisticsTimeInterval, trigger: 'change'},
          {
            validator: (rule, value, callback) => {
              let shiftATimeInterval = this.kanbanData.shiftATimeInterval;
              if (validateTimeIsBetween(value[0], shiftATimeInterval) && validateTimeIsBetween(value[1], shiftATimeInterval)) {
                callback(new Error('A、B班时间重叠'))
              } else {
                callback()
              }
            }, trigger: 'change'
          }
        ],
        equipmentOutput: [{required: true, message: '请选择', trigger: 'change'}],
        equipmentYieldWarning: [{required: true, message: '请选择', trigger: 'change'}],
        equipmentNgTrend: [{required: true, message: '请选择', trigger: 'change'}],
        produceOutputTrend: [{required: true, message: '请选择', trigger: 'change'}],
        produceNgYield: [{required: true, message: '请选择', trigger: 'change'}],
        productionLineSchedule: [
          {required: true, message: '产线产出明细配置不能为空', trigger: 'change'},
          {
            validator: (rule, value, callback) => {
              let newValue = value[value.length - 1]
              let index = value.findIndex(item =>
                item.productionLineId === newValue.productionLineId && item.shift === newValue.shift);
              if (index !== value.length - 1) {
                let msg = '产线' + newValue.productionLineId + ' 班次' + newValue.shift + ' 已存在'
                callback(new Error(msg))
              } else {
                callback()
              }
            }, trigger: 'change'
          }
        ],
        productionLineStatisticsTime: [
          {required: true, message: '产线时间配置不能为空', trigger: 'change'}
        ]
      },
      kanbanData: {
        "equipmentNgTrend": [],
        "equipmentOutput": [],
        "equipmentYieldWarning": [],
        "kanbanDate": "",
        "machineTypeId": "",
        "machineTypeName": "",
        "produceOutputTrend": [],
        "produceNgYield": [],
        "productionLineSchedule": [],
        "productionLineStatisticsTime": [],
        "shiftATimeInterval": [],
        "shiftBTimeInterval": [],
        "statisticsEndTime": "",
        "statisticsStartTime": ""
      },
      productionLineScheduleTableColumns: [
        {label: '班次', prop: 'shift'},
        {label: '产线', prop: 'productionLineName'},
        {label: '人时效率', prop: 'humanEfficiency'},
        {label: '排班人力', prop: 'manpower'},
        {label: '负责人', prop: 'leader'}
      ],
      productionLineStatisticsTimeTableColumns: [
        {label: '序号', type: 'index'},
        {label: '班次', prop: 'shift'},
        {label: '开始时间', prop: 'startTime'},
        {label: '结束时间', prop: 'endTime'},
      ],
      // 新增产线表单
      productionLineScheduleDialogVisible: false,
      productionLineScheduleTitle: '新增产线',
      currentProductionLineScheduleIndex: -1,
      productionLineScheduleFormConfig: [
        {itemType: 'select', prop: 'productionLineId', label: '选择产线', hasSlot: true},
        {itemType: 'select', prop: 'shift', label: '选择班次', enum: 'SHIFT'},
        {itemType: 'select', prop: 'procedureId', label: '选择工序', hasSlot: true},
        {itemType: 'input', prop: 'humanEfficiency', label: '人时效率', type: 'int'},
        {itemType: 'input', prop: 'manpower', label: '排班人力', type: 'int'},
        {itemType: 'input', prop: 'leader', label: '负责人'}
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
        productionLineId: [{required: true, message: '请选择产线', trigger: 'blur'}],
        shift: [{required: true, message: '请选择班次', trigger: 'blur'}],
        procedureId: [{required: true, message: '请选择工序', trigger: 'blur'}],
        humanEfficiency: [{required: true, message: '人时效率必填', trigger: 'blur'}],
        manpower: [{required: true, message: '排版人力必填', trigger: 'blur'}],
        leader: [{required: true, message: '负责人必填', trigger: 'blur'}]
      },
      // 新增产线时间配置
      productionLineTimeDialogVisible: false,
      productionLineTimeTitle: '新增时间',
      currentProductionLineTimeIndex: -1,
      productionLineTimeFormConfig: [
        {itemType: 'select', prop: 'shift', label: '班次', enum: 'SHIFT'},
        {itemType: 'datePicker', prop: 'startTime', label: '开始时间', hasSlot: true},
        {itemType: 'datePicker', prop: 'endTime', label: '结束时间', type: 'datetime', valueFormat: 'yyyy-MM-dd HH:mm:ss'}
      ],
      productionLineTimeFormData: {
        shift: '',
        startTime: '',
        endTime: ''
      },
      productionLineTimeFormRules: {
        shift: [{required: true, message: '请选择班次', trigger: 'blur'}],
        startTime: [{required: true, message: '请选择开始时间', trigger: 'change'}],
        endTime: [{required: true, message: '请选择结束时间', trigger: 'change'}],
      }
    }
  },
  computed: {
    productionLineTimeDefaultStartTime() {
      if (!this.productionLineTimeFormData.shift || this.productionLineTimeFormData.shift === '') {
        return ''
      }
      let productionLineStatisticsTime = this.kanbanData.productionLineStatisticsTime;
      if (!productionLineStatisticsTime || productionLineStatisticsTime.length === 0) {
        return ''
      }
      let last = _.findLast(productionLineStatisticsTime, (item) => item.shift === this.productionLineTimeFormData.shift);
      if (last) {
        return last.endTime
      } else {
        return ''
      }
    }
  },
  watch: {
    'kanbanData.machineTypeId': {
      immediate: true,
      handler(newVal, oldVal) {
        if (newVal !== oldVal) {
          // 获取可用设备
          if (newVal) {
            listEquipByMachineType(newVal)
              .then(res => {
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
    intiKanbanData(kanbanId) {
      let params = {
        kanbanId: this.kanbanId
      }
      let self = this
      detail(params)
        .then(res => {
          let kanbanData = res.data
          kanbanData.shiftATimeInterval = [kanbanData.shiftAStartTime, kanbanData.shiftAEndTime]
          kanbanData.shiftBTimeInterval = [kanbanData.shiftBStartTime, kanbanData.shiftBEndTime]
          // 做下兼容
          if (_.isUndefined(kanbanData.productionLineSchedule) || _.isNull(kanbanData.productionLineSchedule)) {
            kanbanData.productionLineSchedule = []
          }
          if (_.isUndefined(kanbanData.productionLineStatisticsTime) || _.isNull(kanbanData.productionLineStatisticsTime)) {
            kanbanData.productionLineStatisticsTime = []
          }
          this.kanbanData = kanbanData
        })
    },
    save(kanbanData) {
      // 处理参数
      let params = {
        equipmentNgTrend: kanbanData.equipmentNgTrend,
        equipmentOutput: kanbanData.equipmentOutput,
        equipmentYieldWarning: kanbanData.equipmentYieldWarning,
        kanbanDate: kanbanData.kanbanDate,
        machineTypeId: kanbanData.machineTypeId,
        machineTypeName: kanbanData.machineTypeName,
        produceOutputTrend: kanbanData.produceOutputTrend,
        produceNgYield: kanbanData.produceNgYield,
        productionLineSchedule: kanbanData.productionLineSchedule,
        productionLineStatisticsTime: kanbanData.productionLineStatisticsTime,
        shiftAStartTime: kanbanData.shiftATimeInterval[0],
        shiftAEndTime: kanbanData.shiftATimeInterval[1],
        shiftBStartTime: kanbanData.shiftBTimeInterval[0],
        shiftBEndTime: kanbanData.shiftBTimeInterval[1],
        statisticsEndTime: kanbanData.statisticsEndTime,
        statisticsStartTime: kanbanData.statisticsStartTime
      }
      if (this.operation === updateOperation) {
        params.kanbanId = this.kanbanId
      }
      // 调用保存接口
      if (this.operation === addOperation) {
        return add(params)
      } else if (this.operation === updateOperation) {
        return edit(params)
      } else {
        return Promise.reject('未知操作')
      }
    },
    submitSuccess(formData) {
      this.$baseMessage('保存成功', 'success')
      this.toKanbanList()
    },
    initWorkProcedure() {
      workProcedureQueryAll()
        .then(res => {
          this.procedureList = res.data
        })
    },
    initProductionLine(machineTypeId) {
      let params = {
        machineTypeId: machineTypeId
      }
      listProductionLine(params)
        .then(res => {
          this.productionLineList = res.data
        })
    },
    toKanbanList() {
      this.$router.push('/kanban/list')
    },
    handleMachineTypeSelected(val) {
      this.kanbanData.machineTypeId = val.machineTypeId
      this.kanbanData.machineTypeName = val.name
    },
    // 产线配置方法
    submitProductionLineSchedule(productionLineSchedule) {
      productionLineSchedule.productionLineName = this.productionLineList
        .find((item) => item.productionLineId === productionLineSchedule.productionLineId)
        .name
      console.log("-> productionLineSchedule", productionLineSchedule);
      if (this.currentProductionLineScheduleIndex === -1) {
        this.kanbanData.productionLineSchedule.push(Object.assign({}, productionLineSchedule))
      } else {
        Object.assign(this.kanbanData.productionLineSchedule[this.currentProductionLineScheduleIndex], productionLineSchedule)
      }
      this.$refs['form'].validateField(['productionLineSchedule'])
      return Promise.resolve()
    },
    productionLineScheduleClose() {
      this.$refs.productionLineScheduleForm.reset()
      this.productionLineScheduleDialogVisible = false
    },
    showAddProductionLineScheduleDialog() {
      this.productionLineScheduleTitle = '新增产线'
      this.currentProductionLineScheduleIndex = -1
      this.showProductionLineScheduleDialog()
    },
    showEditProductionLineScheduleDialog(index, productionLineSchedule) {
      this.productionLineScheduleTitle = '编辑产线'
      this.currentProductionLineScheduleIndex = index
      this.productionLineScheduleFormData = Object.assign({}, productionLineSchedule)
      this.showProductionLineScheduleDialog()
    },
    showProductionLineScheduleDialog() {
      this.productionLineScheduleDialogVisible = true
    },
    // 产线时间配置方法
    submitProductionLineTime(productionLineTime) {
      if (this.currentProductionLineTimeIndex === -1) {
        this.kanbanData.productionLineStatisticsTime.push(Object.assign({}, productionLineTime))
      } else {
        Object.assign(this.kanbanData.productionLineStatisticsTime[this.currentProductionLineTimeIndex], productionLineTime)
      }
      this.$refs['form'].validateField(['productionLineStatisticsTime'])
      return Promise.resolve()
    },
    productionLineTimeClose() {
      this.$refs.productionLineTimeForm.reset()
      this.productionLineTimeDialogVisible = false
    },
    showAddProductionLineTimeDialog() {
      this.productionLineTimeTitle = '新增时间'
      this.currentProductionLineTimeIndex = -1
      this.showProductionTimeDialog()
    },
    showEditProductionLineTitleDialog(index, productionLineTime) {
      this.productionLineTimeTitle = '编辑时间'
      this.currentProductionLineTimeIndex = index
      this.productionLineTimeFormData = Object.assign({}, productionLineTime)
      this.showProductionTimeDialog()
    },
    showProductionTimeDialog() {
      this.productionLineTimeDialogVisible = true
    },
    delRow(tableData, index, field) {
      tableData.splice(index, 1)
      this.$refs['form'].validateField([field])
    }
  }
}
</script>

<style scoped>

</style>
