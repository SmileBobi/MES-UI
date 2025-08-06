import Vue from 'vue'
import VueRouter from 'vue-router'
import Layout from '@/layouts'
import EmptyLayout from '@/layouts/EmptyLayout'
import { publicPath, routerMode, loginInterception } from '@/config'
import store from '@/store'

Vue.use(VueRouter)
// 不需要权限的路由
export const constantRoutes = [
  {
    path: '/login',
    component: () => import('@/views/login/Login'),
    hidden: true
  },
  {
    path: '/401',
    name: '401',
    component: () => import('@/views/401'),
    hidden: true
  },
  {
    path: '/404',
    name: '404',
    component: () => import('@/views/404'),
    hidden: true
  },
  {
    path: '/',
    component: Layout,
    redirect: 'index',
    hidden: false,
    children: [
      {
        path: 'index',
        name: 'Index',
        component: () => import('@/views/index/index'),
        meta: {
          title: '首页',
          affix: true
        }
      }
    ]
  },
]

/**
 * 需要权限的列表
 */
export const asyncRoutes = [
  {
    path: '/system',
    component: Layout,
    name: 'System',
    meta: { title: '系统管理' },
    children: [
      {
        path: 'user',
        name: 'UserList',
        component: () => import('@/views/system/user/index'),
        meta: { title: '用户管理' }
      },
      {
        path: 'role',
        name: 'Role',
        component: () => import('@/views/system/role/index'),
        meta: { title: '角色管理' }
      },
      {
        path: 'Permission',
        name: 'Permission',
        component: () => import('@/views/system/permission/index'),
        meta: { title: '权限管理' }
      },
      {
        path: 'factory',
        name: 'FactoryList',
        component: () => import('@/views/factory/index'),
        meta: { title: '工厂管理' }
      },
      {
        path: 'scheduling',
        name: 'Scheduling',
        component: () => import('@/views/scheduling/index'),
        meta: { title: '日历' }
      }
    ]
  },
  {
    path: '/Order',
    component: Layout,
    name: 'Order',
    meta: { title: '订单管理' },
    children: [
      {
        path: 'productOrder',
        name: 'ProductOrder',
        component: () => import('@/views/productOrder/index'),
        meta: { title: '生产订单' }
      },
      {
        path: 'productOrderDetail',
        name: 'ProductOrderDetail',
        component: () => import('@/views/productOrderDetail/index'),
        meta: { title: '订单明细' }
      },
      {
        path: 'productOrderPlan/:orderId',
        name: 'ProductOrderPlan',
        component: () => import('@/views/productOrder/plan'),
        meta: { title: '订单进度' },
        hidden: true
      },
      {
        path: '/badOrder',
        name: 'BadOrder',
        component: () => import('@/views/badOrder/index'),
        meta: { title: '不良品记录表' }
      },
    ]
  },
  {
    path: '/basicMaterial',
    name: 'BasicMaterial',
    component: Layout,
    meta: { title: '基础资料管理' },
    children: [
      {
        path: 'material',
        name: 'MaterialList',
        component: () => import('@/views/basicData/material/index'),
        meta: { title: '物料管理' }
      },
      {
        path: '/materialInventory',
        name: 'MaterialInventory',
        component: () => import('@/views/basicData/materialInventory/list'),
        meta: { title: '物料清单' }
      },
      {
        path: 'procedure',
        name: 'ProcedureList',
        component: () => import('@/views/basicData/workProcedure/index'),
        meta: { title: '工序管理' }
      },
      {
        path: 'processRoute',
        name: 'ProcessRoute',
        meta: { title: '工艺路线' },
        component: () => import('@/views/basicData/processRoute/index')
      },
      {
        path: 'processRouteEdit',
        name: 'ProcessRouteEdit',
        meta: { title: '工艺路线编辑' },
        component: () => import('@/views/basicData/processRoute/edit'),
        hidden: true
      },
      {
        path: 'processRouteManHour',
        name: 'ProcessRouteManHour',
        meta: { title: '调整工时/产能' },
        component: () => import('@/views/basicData/processRoute/manHour'),
        hidden: true
      },
      {
        path: 'processRouteManpower',
        name: 'ProcessRouteManpower',
        meta: { title: '计算人力' },
        component: () => import('@/views/basicData/processRoute/manpower'),
        hidden: true
      },
      {
        path: '/manpowerRecord',
        name: 'ManpowerRecord',
        meta: { title: '人力需求记录' },
        component: () => import('@/views/basicData/manpowerRecord/index')
      },
      {
        path: 'productionLine',
        name: 'ProductionLine',
        component: () => import('@/views/productionLine/index'),
        meta: { title: '产线管理' }
      },
      {
        path: 'machineType',
        name: 'MachineType',
        component: () => import('@/views/machineType/index'),
        meta: { title: '机种管理' }
      },
      {
        path: 'workshop',
        name: 'Workshop',
        component: () => import('@/views/workshop/index'),
        meta: { title: '车间管理' }
      },

      {
        path: '/productionError',
        name: 'ProductionError',
        component: () => import('@/views/basicData/productionError/index'),
        meta: { title: '生产异常管理' }
      },

      {
        path: '/custom/list',
        name: 'Custom',
        component: () => import('@/views/custom/index'),
        meta: { title: '客户管理' }
      },
      {
        path: '/customMaterialCompare/list',
        name: 'CustomMaterialCompare',
        component: () => import('@/views/customMaterialCompare/index'),
        meta: { title: '客户物料对照管理' }
      },
      {
        path: '/packageTransfer',
        name: 'PackageTransfer',
        component: () => import('@/views/packageTransfer/index'),
        meta: { title: '箱号转移' }
      },
      {
        path: '/transfer',
        name: 'Transfer',
        meta: { title: '箱号批量转移' },
        component: () => import('@/views/packageTransfer/transfer'),
        hidden: true
      },

      {
        path: '/materialBatch',
        name: 'MaterialBatch',
        component: () => import('@/views/basicData/materialBatch/list'),
        meta: { title: '产品批次数管理' }
      },
      {
        path: '/codeRules',
        name: 'CodeRules',
        component: () => import('@/views/basicData/codeRules/list'),
        meta: { title: '序列号编码规则' }
      },
      {
        path: '/markingRecord',
        name: 'MarkingRecord',
        component: () => import('@/views/basicData/codeRecord/list'),
        meta: { title: '序列号喷码记录' }
      },
      {
        path: '/reportCodeRules',
        name: 'ReportCodeRules',
        component: () => import('@/views/basicData/reportCodeRules/list'),
        meta: { title: '报工产品编码规则' }
      },
      {
        path: '/tcoElectricalMeasurement',
        name: 'TcoElectricalMeasurement',
        component: () => import('@/views/basicData/tcoElectricalMeasurement/index'),
        meta: { title: 'TCO电测阻值规则' }
      },
      {
        path: '/tcorelation',
        name: 'TcoRelation',
        component: () => import('@/views/basicData/tcorelation/index'),
        meta: { title: 'TCO治具与机种关联' }
      }
    ]
  },
  {
    path: '/deviceManage',
    component: Layout,
    name: 'DeviceManage',
    meta: { title: '设备管理' },
    children: [
      {
        path: '/equipment',
        name: 'Equipment',
        component: () => import('@/views/equipment/index'),
        meta: { title: '设备管理' }
      },
      {
        path: '/equipmentAbnormal',
        name: 'EquipmentAbnormal',
        component: () => import('@/views/equipment/abnormal'),
        meta: { title: '设备异常记录' }
      },
      {
        path: '/overhaul/list',
        name: 'Overhaul',
        component: () => import('@/views/overhaul/index'),
        meta: { title: '设备检修&确认人员 ' }
      },
      {
        path: '/andon/list',
        name: 'AndonList',
        component: () => import('@/views/andon/list/index'),
        meta: { title: '设备安灯' }
      },
      {
        path: '/downtime/record',
        name: 'Record',
        component: () => import('@/views/downtime/record/index'),
        meta: { title: '设备宕机记录' }
      },
      {
        path: '/downtime/comparison',
        name: 'Comparison',
        component: () => import('@/views/downtime/comparison/index'),
        meta: { title: '设备宕机代码对应表' }
      },
      {
        path: 'equipmentExcellentRate',
        name: 'EquipmentExcellentRate',
        component: () => import('@/views/reportForm/equipment/index'),
        meta: { title: '设备良率统计表' }
      },
      // {
      //   path: '/andon/bulletin',
      //   name: 'AndonBulletins',
      //   component: () => import('@/views/andon/bulletin/index'),
      //   meta: { title: '安灯看板', keepAlive: true }
      // },
    ]
  },

  {
    path: '/moldFixture',
    component: Layout,
    name: 'MoldFixture',
    meta: { title: '模治具管理' },
    children: [
      {
        path: '/maintenanceItem',
        name: 'MaintenanceItem',
        component: () => import('@/views/gauge/maintenanceItem'),
        meta: { title: '治具维修项' }
      },
      {
        path: '/serviceItem',
        name: 'ServiceItem',
        component: () => import('@/views/basicData/serviceItem/index'),
        meta: { title: '治具保养项' }
      },
      {
        path: '/spot',
        name: 'Spot',
        component: () => import('@/views/basicData/spot/index'),
        meta: { title: '治具点检项' }
      },
      {
        path: '/drawing',
        name: 'Drawing',
        component: () => import('@/views/gauge/drawing'),
        meta: { title: '治具图纸' }
      },
      {
        path: '/gauge',
        name: 'Gauge',
        component: () => import('@/views/gauge/index'),
        meta: { title: '治具管理' }
      },

      {
        path: '/gaugeReport',
        name: 'GaugeReport',
        component: () => import('@/views/gauge/repotr'),
        meta: { title: '治具报工' }
      },
      {
        path: '/gaugeReportRecord',
        name: 'GaugeReportRecord',
        component: () => import('@/views/gauge/repotrRecord'),
        meta: { title: '治具报工记录' }
      },
      {
        path: '/tcoGauge',
        name: 'TcoGauge',
        component: () => import('@/views/tcoGauge/index'),
        meta: { title: 'TCO治具管理' }
      },
    ]
  },
  {
    path: '/preProcess',
    component: Layout,
    name: 'PreProcess',
    meta: { title: '前制程' },
    children: [
      {
        path: '/materialMould',
        name: 'MaterialMould',
        component: () => import('@/views/preProcess/materialMould/index'),
        meta: { title: '料号与模具关系表' }
      },
      {
        path: '/rushCuIndex',
        name: 'RushCuIndex',
        component: () => import('@/views/preProcess/rushCu/rushCu'),
        meta: { title: '冲Cu' }
      },
      {
        path: '/rushCu',
        name: 'RushCu',
        component: () => import('@/views/preProcess/rushCu/index'),
        meta: { title: '冲Cu记录表' }
      },
      {
        path: '/rushPiIndex',
        name: 'RushPiIndex',
        component: () => import('@/views/preProcess/rushPi/rushPi'),
        meta: { title: '冲Pi膜' },
      },
      {
        path: '/rushPi',
        name: 'RushPi',
        component: () => import('@/views/preProcess/rushPi/index'),
        meta: { title: '冲Pi膜记录表' },
      },
      {
        path: '/stickFilm',
        name: 'StickFilm',
        component: () => import('@/views/preProcess/stickFilm/index'),
        meta: { title: '贴膜' },
      },
      {
        path: '/stickFilmRecord',
        name: 'StickFilmRecord',
        component: () => import('@/views/preProcess/stickFilm/record'),
        meta: { title: '贴膜记录表' },
      },
      {
        path: '/hotPressure',
        name: 'HotPressure',
        component: () => import('@/views/preProcess/hotPressure/index'),
        meta: { title: '热压' },
      },
      {
        path: '/hotPressureRecord',
        name: 'HotPressureRecord',
        component: () => import('@/views/preProcess/hotPressure/record'),
        meta: { title: '热压记录表' },
      },
      {
        path: '/osp',
        name: 'Osp',
        component: () => import('@/views/preProcess/OSP/index'),
        meta: { title: 'OSP' },
      },
      {
        path: '/ospRecord',
        name: 'OspRecord',
        component: () => import('@/views/preProcess/OSP/record'),
        meta: { title: 'OSP记录表' },
      },
      {
        path: '/rushShape',
        name: 'RushShape',
        component: () => import('@/views/preProcess/rushShape/index'),
        meta: { title: '冲外形' },
      },
      {
        path: '/rushShapeRecord',
        name: 'RushShapeRecord',
        component: () => import('@/views/preProcess/rushShape/record'),
        meta: { title: '冲外形记录表' },
      },
      {
        path: '/shapeTest',
        name: 'ShapeTest',
        component: () => import('@/views/preProcess/shapeTest/index'),
        meta: { title: '外形检验' },
      },
      {
        path: '/shapeTestRecord',
        name: 'ShapeTestRecord',
        component: () => import('@/views/preProcess/shapeTest/record'),
        meta: { title: '外形检验记录表' },
      },
      {
        path: '/dateBack',
        name: 'DateBack',
        component: () => import('@/views/preProcess/dateBack/index'),
        meta: { title: '前制程追溯' },
      }
    ]
  },
  {
    path: '/report',
    component: Layout,
    name: 'Report',
    meta: { title: '生产报工' },
    children: [
      {
        path: '/report/weld',
        name: 'Weld',
        component: () => import('@/views/report/weld/index'),
        meta: { title: '焊接报工' }
      },
      {
        path: '/report/weld/list',
        name: 'WeldReportList',
        component: () => import('@/views/report/weld/List'),
        meta: { title: '焊接报工列表' }
      },
      {
        path: '/report/laserWeld/index',
        name: 'LaserWeld',
        meta: { title: '激光焊接报工' },
        component: () => import('@/views/report/laserWeld/laser')
      },
      {
        path: '/report/laserWeld/list',
        name: 'LaserReportList',
        component: () => import('@/views/report/laserWeld/List'),
        meta: { title: '激光焊接报工列表' }
      },
      {
        path: '/report/CCD',
        name: 'CCD',
        component: () => import('@/views/report/CCD'),
        meta: { title: 'CCD报工列表' }
      },

      {
        path: '/report/lamination',
        name: 'Lamination',
        component: () => import('@/views/report/lamination/index'),
        meta: { title: '压合报工' }
      },
      {
        path: '/report/laminationList',
        name: 'LaminationList',
        component: () => import('@/views/report/lamination/list'),
        meta: { title: '压合报工列表' }
      },
      // {
      //   path: '/report/pdaCheck',
      //   name: 'PdaCheck',
      //   component: () => import('@/views/report/pdaCheck/index'),
      //   meta: { title: '焊盘校验报工' }
      // },
      {
        path: '/report/pdaCheckList',
        name: 'PdaCheckList',
        component: () => import('@/views/report/pdaCheck/list'),
        meta: { title: '焊盘校验报工列表' }
      },
      {
        path: '/report/resistance',
        name: 'Resistance',
        component: () => import('@/views/report/resistance'),
        meta: { title: '电阻报工列表' }
      },
      {
        path: '/report/inspection',
        name: 'Inspection',
        component: () => import('@/views/report/inspection/index.vue'),
        meta: { title: '总检报工' }
      },
      {
        path: '/report/inspectionList',
        name: 'InspectionList',
        component: () => import('@/views/report/inspection/list.vue'),
        meta: { title: '总检报工列表' }
      },
      {
        path: '/report/appearance/index',
        name: 'AppearanceIndex',
        component: () => import('@/views/report/appearance/index.vue'),
        meta: { title: 'FQC报工' }
      },
      {
        path: '/report/appearance',
        name: 'Appearance',
        component: () => import('@/views/report/appearance/list.vue'),
        meta: { title: 'FQC报工列表' }
      },
      {
        path: '/report/NTC',
        name: 'NTC',
        component: () => import('@/views/report/NTC'),
        meta: { title: 'NTC报工列表' }
      },
      {
        path: '/dehiscence',
        name: 'Dehiscence',
        component: () => import('@/views/report/dehiscence/list'),
        meta: { title: '开裂检测报工列表' }
      },
      {
        path: '/CHIP',
        name: 'CHIP',
        component: () => import('@/views/report/CHIP/index'),
        meta: { title: '开胶检测报工列表' }
      },
      {
        path: '/report/package',
        name: 'PackageReport',
        component: () => import('@/views/report/package'),
        meta: { title: '包装报工' }
      },
      {
        path: '/report/package/list',
        name: 'PackageReportList',
        component: () => import('@/views/report/package/List'),
        meta: { title: '包装报工列表' }
      },
      {
        path: '/report/package/boxNumberManagement',
        name: 'BoxNumberManagement',
        component: () => import('@/views/boxNumberManagement/index'),
        meta: { title: '箱号管理列表' }
      },


      {
        path: '/codeRepaintIndex',
        name: 'CodeRepaintIndex',
        component: () => import('@/views/basicData/codeRepaint/index'),
        meta: { title: '擦码重喷' }
      },
      {
        path: '/codeRepaint',
        name: 'CodeRepaint',
        component: () => import('@/views/basicData/codeRepaint/list'),
        meta: { title: '喷码重绘列表' }
      },
    ]
  },
  {
    path: '/otherReport',
    component: Layout,
    name: 'OtherReport',
    meta: { title: '其他报工' },
    children: [
      {
        path: '/report/reworkt',
        name: 'Reworkt',
        component: () => import('@/views/report/rework/index'),
        meta: { title: '焊接返工' }
      },
      {
        path: '/report/reworkt/list',
        name: 'ReworkReportList',
        component: () => import('@/views/report/rework/list'),
        meta: { title: '焊接返工列表' }
      },
      {
        path: '/report/blisterBox',
        name: 'BlisterBox',
        component: () => import('@/views/report/blisterBox/list'),
        meta: { title: '吸塑盒电阻报工列表' }
      },
      {
        path: '/report/scanCode',
        name: 'ScanCode',
        component: () => import('@/views/report/scanCode/index'),
        meta: { title: '扫码报工' }
      },
      {
        path: '/report/scanCodeList',
        name: 'ScanCodeList',
        component: () => import('@/views/report/scanCode/list'),
        meta: { title: '扫码报工列表' }
      },
      {
        path: '/report/package/nonScan',
        name: 'NonScan',
        component: () => import('@/views/report/nonScan/index'),
        meta: { title: '非扫码机种报工' }
      },
      {
        path: '/report/package/nonScanList',
        name: 'NonScanList',
        component: () => import('@/views/report/nonScanList/index'),
        meta: { title: '非扫码报工列表' }
      },
    ]
  },
  //品保
  {
    path: '/qualityAssurance',
    component: Layout,
    name: 'QualityAssurance',
    meta: { title: '品保管理' },
    children: [{
      path: '/batch/index',
      name: 'Batch',
      component: () => import('@/views/batch/index'),
      meta: { title: '批量数据处理' }
    },
    {
      path: '/sizeControl',
      name: 'SizeControl',
      component: () => import('@/views/qualityAssurance/sizeControl/index'),
      meta: { title: '尺寸管控规则' }
    },
    {
      path: '/pullControl',
      name: 'PullControl',
      component: () => import('@/views/qualityAssurance/pullControl/index'),
      meta: { title: '拉力管控规则' }
    },
    {
      path: '/torqueControl',
      name: 'TorqueControl',
      component: () => import('@/views/qualityAssurance/torqueControl/index'),
      meta: { title: '扭力管控规则' }
    },
    {
      path: '/sizeTest',
      name: 'SizeTest',
      component: () => import('@/views/qualityAssurance/sizeTest/index'),
      meta: { title: '尺寸测试' }
    },
    {
      path: '/sizeTestList',
      name: 'SizeTestList',
      component: () => import('@/views/qualityAssurance/sizeTest/list'),
      meta: { title: '尺寸测试数据' }
    },
    {
      path: '/pullTest',
      name: 'PullTest',
      component: () => import('@/views/qualityAssurance/pullTest/index'),
      meta: { title: '拉力测试' }
    },
    {
      path: '/pullTestList',
      name: 'PullTestList',
      component: () => import('@/views/qualityAssurance/pullTest/list'),
      meta: { title: '拉力测试数据', keepAlive: true }
    },
    {
      path: '/torqueTest',
      name: 'TorqueTest',
      component: () => import('@/views/qualityAssurance/torqueTest/index'),
      meta: { title: '扭力测试' }
    },
    {
      path: '/torqueTestList',
      name: 'TorqueTestList',
      component: () => import('@/views/qualityAssurance/torqueTest/list'),
      meta: { title: '扭力测试数据' }
    },
    {
      path: '/exportPreview',
      name: 'ExportPreview',
      component: () => import('@/views/qualityAssurance/exportPreview/index'),
      meta: { title: '导出预览' },
      hidden: true,
    },
    {
      path: '/inspectItems',
      name: 'InspectItems',
      component: () => import('@/views/qualityAssurance/inspectItems/index'),
      meta: { title: '检验项' }
    },
    {
      path: '/inspectRule',
      name: 'InspectRule',
      component: () => import('@/views/qualityAssurance/inspectRule/index'),
      meta: { title: '检验规则' }
    },
    {
      path: '/firstSample',
      name: 'FirstSample',
      component: () => import('@/views/qualityAssurance/firstSample/index'),
      meta: { title: '首样报告' }
    },
    {
      path: '/firstSampleList',
      name: 'FirstSampleList',
      component: () => import('@/views/qualityAssurance/firstSample/list'),
      meta: { title: '首样报告列表' }
    },
    {
      path: '/processRule',
      name: 'ProcessRule',
      component: () => import('@/views/qualityAssurance/process/rule'),
      meta: { title: '制程管制规则 ' }
    },
    {
      path: '/processControl',
      name: 'ProcessControl',
      component: () => import('@/views/qualityAssurance/process/control'),
      meta: { title: '制程条件管制' }
    },
    {
      path: '/processRecord',
      name: 'ProcessRecord',
      component: () => import('@/views/qualityAssurance/process/record'),
      meta: { title: '制程条件管制记录' }
    },
    {
      path: '/errorCode',
      name: 'ErrorCode',
      component: () => import('@/views/qualityAssurance/errorCode/index'),
      meta: { title: '异常编码维护' }
    },
    ]
  },
  {
    path: '/daily/statistics',
    component: Layout,
    name: 'DailyStatistics',
    meta: { title: '数据统计' },
    children: [
      {
        path: 'attendance',
        name: 'DailyStatisticsAttendance',
        meta: { title: '机种每日出勤列表' },
        component: () => import('@/views/dailyStatistics/attendance')
      },
      {
        path: '/targetYield',
        name: 'TargetYield',
        component: () => import('@/views/basicData/targetYield/index'),
        meta: { title: '机种每日目标产量管理' }
      },
      {
        path: '/kanban/list',
        name: 'ProductionKanbanList',
        component: () => import('@/views/board/production/list'),
        meta: { title: '生产看板列表', keepAlive: true }
      },
      {
        path: '/kanban/edit',
        name: 'ProductionKanbanEdit',
        component: () => import('@/views/board/production/edit'),
        hidden: true,
        meta: { title: '生产看板编辑' }
      },
      {
        path: '/andon/kbss',
        name: 'Kbss',
        component: () => import('@/views/andon/kbss/index'),
        meta: { title: '生产管理看板', keepAlive: true }
      },
      {
        path: '/packageMaterialCheck/edit',
        name: 'PackageMaterialCheckEdit',
        component: () => import('@/views/packageMaterialCheck/edit'),
        meta: { title: '物料箱号校验' }
      },
      {
        path: '/packageMaterialCheck/list',
        name: 'PackageMaterialCheckList',
        component: () => import('@/views/packageMaterialCheck/index'),
        meta: { title: '物料箱号校验列表' }
      },
      {
        path: '/approval',
        name: 'Approval',
        component: () =>
          import('@/views/produceSend/approval/list'),
        meta: { title: '证书审批人列表' }
      },
      {
        path: '/certificate',
        name: 'Certificate',
        component: () =>
          import('@/views/produceSend/certificate/list'),
        meta: { title: '证书列表' }
      },
    ]
  },
  {
    path: '/board',
    component: EmptyLayout,
    name: 'Board',
    children: [
      {
        path: '/board/production',
        name: 'BoardProduction',
        hidden: true,
        component: () => import('@/views/board/production'),
        meta: { title: '生产看板', keepAlive: true }
      }
    ]
  },
  {
    path: '/warning',
    component: Layout,
    name: 'Warning',
    meta: { title: '预警管理' },
    children: [
      {
        path: '/warning/equipmentYield',
        name: 'EquipmentYield',
        component: () => import('@/views/warning/equipmentYield'),
        meta: { title: '设备良率预警' }
      },
      {
        path: '/warning/gaugeYield',
        name: 'GaugeYield',
        component: () => import('@/views/warning/gaugeYield'),
        meta: { title: '治具良率预警' }
      },
      {
        path: '/warning/laserYield',
        name: 'LaserYield',
        component: () => import('@/views/warning/laserYield'),
        meta: { title: '激光焊接良率预警' }
      },
      {
        path: '/warning/workYied',
        name: 'WorkYied',
        component: () => import('@/views/warning/workYied'),
        meta: { title: '工站良率统计' }
      },
      {
        path: '/warning/service',
        name: 'Service',
        component: () => import('@/views/warning/service'),
        meta: { title: '治具保养预警' }
      },
      {
        path: '/warning/maintenance',
        name: 'Maintenance',
        component: () => import('@/views/warning/maintenance'),
        meta: { title: '治具维修预警' }
      },
      {
        path: '/warning/noticeMail',
        name: 'NoticeMail',
        component: () => import('@/views/warning/noticeMail'),
        meta: { title: '通知邮箱' }
      },
      {
        path: '/warning/interval',
        name: 'Interval',
        component: () => import('@/views/warning/interval'),
        meta: { title: '预警时间间隔' }
      },
      {
        path: '/warning/statistics',
        name: 'Statistics',
        component: () => import('@/views/warning/statistics'),
        meta: { title: '良率统计详情' }
      },
      {
        path: '/warning/charts',
        name: 'WarningCharts',
        component: () => import('@/views/warning/charts'),
        meta: { title: '良率趋势图' }
      },
    ]
  },

  {
    path: '/tcoRetrospect',
    name: 'TcoRetrospect',
    component: Layout,
    meta: { title: 'TCO' },
    children: [
      {
        path: '/tcoRetrospect/labelPrint',
        name: 'LabelPrint',
        component: () => import('@/views/tcoRetrospect/labelPrint/index'),
        meta: { title: '包装标签列表' }
      },
      {
        path: '/tcoRetrospect/labelPrintEdit',
        name: 'LabelPrintEdit',
        component: () => import('@/views/tcoRetrospect/labelPrint/edit'),
        meta: { title: '包装标签打印' }
      },
      {
        path: '/tcoRetrospect/factoryLabelPrintList',
        name: 'FactoryLabelPrintList',
        component: () =>
          import('@/views/tcoRetrospect/factoryLabelPrint/index'),
        meta: { title: '厂内标签列表' }
      },
      {
        path: '/tcoRetrospect/factoryLabelPrint',
        name: 'FactoryLabelPrint',
        component: () => import('@/views/tcoRetrospect/factoryLabelPrint/edit'),
        meta: { title: '厂内标签打印' }
      },
      {
        path: '/tcoRetrospect/materialTcoCompare',
        name: 'MaterialTcoCompare',
        component: () => import('@/views/tcoRetrospect/materialTcoCompare/list'),
        meta: { title: '成品与TCO型号对照' }
      },
      {
        path: '/tcoRetrospect/feeding',
        name: 'Feeding',
        component: () => import('@/views/tcoRetrospect/feeding/index'),
        meta: { title: '投料' }
      },
      {
        path: '/tcoRetrospect/feedingPrintRecord',
        name: 'FeedingfeedingPrintRecord',
        component: () => import('@/views/tcoRetrospect/feeding/record'),
        meta: { title: '投料标签打印记录' }
      },
      {
        path: '/tcoRetrospect/haltClean',
        name: 'HaltClean',
        component: () => import('@/views/tcoRetrospect/haltClean/index.vue'),
        meta: { title: '停机清料记录' }
      },
      {
        path: '/tcoRetrospect/feedingRelation',
        name: 'FeedingRelation',
        component: () => import('@/views/tcoRetrospect/feddingRelation/index'),
        meta: { title: '料号型号关联' }
      },
      {
        path: '/tcoRetrospect/feedingConfirm',
        name: 'FeedingConfirm',
        component: () => import('@/views/tcoRetrospect/feedingConfirm/index'),
        meta: { title: '投料确认' }
      },

      {
        path: '/tcoRetrospect/feedingDelete',
        name: 'FeedingDelete',
        component: () => import('@/views/tcoRetrospect/feddingDelete/index'),
        meta: { title: '投料记录表' }
      },

      {
        path: '/tcoRetrospect/tcofeeding',
        name: 'TcoFeeding',
        component: () => import('@/views/tcoRetrospect/tcofeeding/index.vue'),
        meta: { title: 'TCO投料' }
      },
      {
        path: '/tcoRetrospect/tcoFeedingConfirm',
        name: 'TcoFeedingConfirm',
        component: () => import('@/views/tcoRetrospect/tcoFeedingConfirm/index.vue'),
        meta: { title: 'TCO投料确认' }
      },
      {
        path: '/tcoRetrospect/tcoFeedingDelete',
        name: 'TcoFeedingDelete',
        component: () => import('@/views/tcoRetrospect/tcoFeedingDelete/index.vue'),
        meta: { title: 'TCO投料删除' }
      },

      {
        path: '/tcoRetrospect/factoryCustomLabelCompare',
        name: 'FactoryCustomLabelCompare',
        component: () =>
          import('@/views/tcoRetrospect/factoryCustomLabelCompare/index'),
        meta: { title: '厂内客户标签对照' }
      },
      {
        path: '/tcoRetrospect/materialRetrospect',
        name: 'MaterialRetrospect',
        component: () =>
          import('@/views/tcoRetrospect/materialRetrospect/index'),
        meta: { title: '原材料追溯' }
      },
      {
        path: '/tcoRetrospect/electricMeasure',
        name: 'TcoElectricMeasure',
        component: () => import('@/views/tcoRetrospect/electricMeasure/index.vue'),
        meta: { title: 'TCO电测列表' }
      },
    ]
  },
  {
    path: '/labelManage',
    name: 'LabelManage',
    component: Layout,
    meta: { title: '标签管理' },
    children: [
      {
        path: '/printFactoryLabel',
        name: 'PrintFactoryLabel',
        component: () =>
          import('@/views/labelManage/factoryLabel/factoryLabel'),
        meta: { title: '打印厂内标签' }
      },
      {
        path: '/printFactoryLabelList',
        name: 'PrintFactoryLabelList',
        component: () => import('@/views/labelManage/factoryLabel/List'),
        meta: { title: '厂内标签记录' }
      },
      {
        path: '/reviewLabelList',
        name: 'ReviewLabelList',
        component: () => import('@/views/labelManage/review/list'),
        meta: { title: '出货标签追溯' }
      }, {
        path: '/deliveryList',
        name: 'DeliveryList',
        component: () => import('@/views/labelManage/delivery/list'),
        meta: { title: '发货批量追溯' }
      }, {
        path: '/fixedAsset',
        name: 'FixedAsset',
        component: () => import('@/views/labelManage/fixedAsset/list'),
        meta: { title: '固定资产卡片' }
      }, {
        path: '/c0001LabelList',
        name: 'C0001LabelList',
        component: () => import('@/views/labelManage/c0001Label/index'),
        meta: { title: 'C0001标签列表' }
      }, {
        path: '/c0002LabelList',
        name: 'C0002LabelList',
        component: () => import('@/views/labelManage/c0002Label/index'),
        meta: { title: 'C0002标签列表' }
      }, {
        path: '/c0015LabelList',
        name: 'C0015LabelList',
        component: () => import('@/views/labelManage/c0015Label/index'),
        meta: { title: 'C0015标签列表' }
      }
    ]
  },

  {
    path: '/fm',
    component: Layout,
    children: [
      {
        path: '/fm/list',
        name: 'FmList',
        component: () => import('@/views/fm/FmList'),
        meta: { title: '导入导出任务列表' }
      }
    ]
  },


  {
    path: '/report-retrospect',
    component: Layout,
    children: [
      {
        path: '/report-retrospect',
        name: 'ReportRetrospect',
        component: () => import('@/views/report/retrospect'),
        meta: { title: '序列号追溯' }
      }
    ]
  },
  {
    path: '/log',
    component: Layout,
    children: [
      {
        path: '/log/api',
        name: 'ApiLog',
        component: () => import('@/views/log'),
        meta: { title: '接口日志' }
      }
    ]
  },
  {
    path: '/skillExam',
    name: 'SkillExam',
    component: Layout,
    meta: { title: '员工技能考核' },
    children: [
      {
        path: '/skillRange',
        name: 'SkillRange',
        component: () => import('@/views/skillExam/skillRange/index'),
        meta: { title: '考察范围列表' }
      }, {
        path: '/testPaper',
        name: 'TestPaper',
        component: () => import('@/views/skillExam/testPaper/index'),
        meta: { title: '试题管理' }
      },
      {
        path: '/testPaperList',
        name: 'TestPaperList',
        component: () => import('@/views/skillExam/testPaperList/list'),
        meta: { title: '试卷列表' }
      }, {
        path: '/testPaperOrganize',
        name: 'TestPaperOrganize',
        component: () => import('@/views/skillExam/testPaperList/organize'),
        hidden: true,
        meta: { title: '试卷管理' }
      }, {
        path: '/testPaperPreview',
        name: 'TestPaperPreview',
        component: () => import('@/views/skillExam/testPaperList/preview'),
        hidden: true,
        meta: { title: '预览试卷' }
      }, {
        path: '/testPaperPerson',
        name: 'TestPaperPerson',
        component: () => import('@/views/skillExam/testPaperList/person'),
        meta: { title: '个人试卷列表' }
      }, {
        path: '/score',
        name: 'Score',
        component: () => import('@/views/skillExam/testPaperList/score'),
        meta: { title: '员工成绩列表' }
      }
    ]
  },

  {
    path: '*',
    redirect: '/404',
    hidden: true
  }
]

let routes = constantRoutes
if (!loginInterception) {
  routes = routes.concat(asyncRoutes)
}

const router = new VueRouter({
  base: publicPath,
  mode: routerMode,
  scrollBehavior: () => ({
    y: 0
  }),
  routes: routes
})

router.afterEach((to, from) => {
  store.dispatch('routes/setCurrentRoute', to)
})

export function resetRouter() {
  location.reload()
}

export default router
