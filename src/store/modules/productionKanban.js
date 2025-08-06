import { detail as modelsAttendanceDetail } from '@/api/modelsAttendance'
import { detail as kanbanDetail } from '@/api/kanban'
import { list as listEquipmentYieldWarning } from '@/api/warning'
import { count as countProduction } from '@/api/productProductionRecords'
import { detail as detailTargetYield } from '@/api/targetYield'
import { calcPercentage } from '@/utils'

const state = () => ({
  configData: {},
  shiftAAttendance: {
    target: undefined,
    actual: undefined
  },
  shiftBAttendance: {
    target: undefined,
    actual: undefined
  },
  equipmentYieldWarningList: [],
  shiftAOutput: 0,
  shiftBOutput: 0,
  shiftATargetOutput: 0,
  shiftBTargetOutput: 0
})

const getters = {
  configData: (state) => state.configData,
  machineTypeId: (state) => state.configData.machineTypeId,
  machineTypeName: (state) => state.configData.machineTypeName,
  kanbanDate: (state) => state.configData.kanbanDate,
  shiftAActualAttendance: (state) => state.shiftAAttendance.actual,
  shiftBActualAttendance: (state) => state.shiftBAttendance.actual,
  shiftAAttendanceRate: (state) =>
    calcPercentage(
      state.shiftAAttendance.actual,
      state.shiftAAttendance.target
    ),
  shiftBAttendanceRate: (state) =>
    calcPercentage(
      state.shiftBAttendance.actual,
      state.shiftBAttendance.target
    ),
  equipmentYieldWarningList: (state) => state.equipmentYieldWarningList || [],
  equipmentYieldWarningCount: (state) =>
    state.equipmentYieldWarningList
      ? state.equipmentYieldWarningList.length
      : 0,
  shiftAOutput: (state) => state.shiftAOutput || 0,
  shiftBOutput: (state) => state.shiftBOutput || 0,
  shiftATargetOutput: (state) => state.shiftATargetOutput || 0,
  shiftBTargetOutput: (state) => state.shiftBTargetOutput || 0,
  shiftAAchievingRate: (state) =>
    calcPercentage(state.shiftAOutput, state.shiftATargetOutput),
  shiftBAchievingRate: (state) =>
    calcPercentage(state.shiftBOutput, state.shiftBTargetOutput)
}

const mutations = {
  setConfigData(state, configData) {
    state.configData = configData
  },
  setShiftATargetAttendance(state, attendance) {
    state.shiftAAttendance.target = attendance
  },
  setShiftBTargetAttendance(state, attendance) {
    state.shiftBAttendance.target = attendance
  },
  setShiftAActualAttendance(state, attendance) {
    state.shiftAAttendance.actual = attendance
  },
  setShiftBActualAttendance(state, attendance) {
    state.shiftBAttendance.actual = attendance
  },
  setEquipmentYieldWarningList(state, equipmentYieldWarningList) {
    state.equipmentYieldWarningList = equipmentYieldWarningList
  },
  setShiftAOutput(state, output) {
    state.shiftAOutput = output
  },
  setShiftBOutput(state, output) {
    state.shiftBOutput = output
  },
  setShiftATargetOutput(state, output) {
    state.shiftATargetOutput = output
  },
  setShiftBTargetOutput(state, output) {
    state.shiftBTargetOutput = output
  }
}

const actions = {
  setConfigData({ commit }, configData) {
    commit('setConfigData', configData)
  },
  async getKanbanDetail({ commit, dispatch }, kanbanId) {
    await kanbanDetail({ kanbanId: kanbanId }).then((res) => {
      commit('setConfigData', res.data)
    })
  },
  getAttendanceDetail({ commit }, { machineTypeId, kanbanDate }) {
    let params = {
      machineTypeId: machineTypeId,
      attendanceDate: kanbanDate,
      shift: 'A'
    }
    modelsAttendanceDetail(params).then((res) => {
      if (res.data) {
        commit('setShiftATargetAttendance', res.data.supposedNum)
        commit('setShiftAActualAttendance', res.data.actualNum)
      }
    })
    params.shift = 'B'
    modelsAttendanceDetail(params).then((res) => {
      if (res.data) {
        commit('setShiftBTargetAttendance', res.data.supposedNum)
        commit('setShiftBActualAttendance', res.data.actualNum)
      }
    })
  },
  getTargetYieldDetail({ commit }, { machineTypeId, kanbanDate }) {
    let params = {
      machineTypeId: machineTypeId,
      attendanceDate: kanbanDate,
      shift: 'A'
    }
    detailTargetYield(params).then((res) => {
      if (res.data) {
        commit('setShiftATargetOutput', res.data.targetYield)
      }
    })
    params.shift = 'B'
    detailTargetYield(params).then((res) => {
      if (res.data) {
        commit('setShiftBTargetOutput', res.data.targetYield)
      }
    })
  },
  getEquipmentYieldWarningList(
    { commit },
    { equipmentIds, warningTimeInterval }
  ) {
    let params = {
      equipmentIds,
      warningTimeInterval: warningTimeInterval
    }
    listEquipmentYieldWarning(params).then((res) => {
      commit('setEquipmentYieldWarningList', res.data)
    })
  },
  getProductionCount({ commit }, configData) {
    // 统计A班
    if (configData.shiftAStartTime && configData.shiftAEndTime) {
      let params = {
        machineTypeId: configData.machineTypeId,
        completeTimeInterval: [
          configData.shiftAStartTime,
          configData.shiftAEndTime
        ]
      }
      countProduction(params).then((res) => {
        commit('setShiftAOutput', res.data)
      })
    }
    // 统计B班
    if (configData.shiftBStartTime && configData.shiftBEndTime) {
      let params = {
        machineTypeId: configData.machineTypeId,
        completeTimeInterval: [
          configData.shiftBStartTime,
          configData.shiftBEndTime
        ]
      }
      countProduction(params).then((res) => {
        commit('setShiftBOutput', res.data)
      })
    }
  }
}

export default { state, getters, mutations, actions }
