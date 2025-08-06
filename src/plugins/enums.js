import Enum from '@/utils/enum'
import Vue from 'vue'

let enumInfo = {
  // 客户标签类型
  CUSTOM_LABEL_TYPE: [
    { label: '内箱', value: 'NX' },
    { label: '外箱', value: 'WX' }
  ],
  PERMISSION_TYPE: [
    { label: '正常', value: '0' },
    { label: '菜单', value: '1' },
    { label: '按钮', value: '2' },
    { label: '链接', value: '3' }
  ],
  ROLE_TYPE: [
    { label: '不需要', value: 1 },
    { label: '需要', value: 2 }
  ],
  USER_ENABLE_STATE: [
    { label: '已审核', value: true },
    { label: '未审核', value: false }
  ],
  USER_STATUS: [
    { label: '启用', value: '00' },
    { label: '未启用', value: '01' }
  ],
  REVIEW_STATUS: [
    { label: '已审核', value: 1 },
    { label: '未审核', value: 2 }
  ],
  GAUGE_STATUS: [
    { label: '正常', value: 1 },
    { label: '保养中', value: 2 },
    { label: '已达上限', value: 3 },
    { label: '待保养', value: 4 },
    { label: '待维修', value: 5 },
    { label: '维修中', value: 6 },
    { label: '报废', value: 7 },
  ],
  CLOSE_STATUS: [
    { label: '手动结案', value: 1 },
    { label: '自动结案', value: 2 },
    { label: '未结案', value: 3 }
  ],
  // 客户(之后改成可配置)
  CUSTOM: [{ label: 'C0010', value: 'C0010' }],
  // 是否
  YN: [
    { label: '是', value: '1' },
    { label: '否', value: '0' }
  ],
  FM_TASK_STATUS: [
    { label: '等待执行', value: '00' },
    { label: '正在执行', value: '10' },
    { label: '完成', value: '20' },
    { label: '取消', value: '21' },
    { label: '异常', value: '30' }
  ],
  FM_TASK_TYPE: [
    { label: '导入', value: 1 },
    { label: '导出', value: 2 }
  ],
  DOCUMENT_STATUS: [
    { label: '已审核', value: 1 },
    { label: '未审核', value: 2 }
  ],
  HANDLE_RESULT_STATUS: [
    { label: '成功', value: 'success' },
    { label: '失败', value: 'fail' }
  ],
  REPORT_TYPE: [
    { label: '焊接汇报单', value: '1001' },
    { label: 'CCD汇报单', value: '1002' },
    { label: '电阻汇报单', value: '1003' },
    { label: '包装汇报单', value: '1004' },
    { label: '激光焊接汇报单', value: '1005' },
    { label: '总检报单', value: '1006' },
    { label: '外观总检', value: '1007' },
    { label: '压合汇报单', value: '1008' },
    { label: '开裂检测汇报单', value: '1009' },
    { label: 'NTC汇报单', value: '1010' },
    { label: '开胶汇报单', value: '1011' },
    { label: '焊盘校验', value: '1012' }
  ],
  OK_NG: [
    { label: 'OK', value: '1' },
    { label: 'NG', value: '0' }
  ],
  LOG_TYPE: [
    { label: '操作日志', value: '10' },
    { label: '认证日志', value: '20' },
    { label: '异常', value: '30' }
  ],
  API_RESULT: [
    { label: '成功', value: 0 },
    { label: '失败', value: 1 }
  ],
  SHIFT: [
    { label: 'A班', value: 'A' },
    { label: 'B班', value: 'B' }
  ],
  REPORT_LOCK_STATE: [
    { label: '已锁定', value: 1 },
    { label: '未锁定', value: 0 }
  ],
  REPORT_LOCK: [
    { label: '已锁定', value: '1' },
    { label: '未锁定', value: '0' }
  ],
  REPORT_TYPE_FIXTURE: [
    { label: '焊接汇报单', value: '1001' },
    { label: '包装汇报单', value: '1004' },
    { label: '激光焊接汇报单', value: '1005' }
  ],
  CONFIRM_STATUS: [
    { label: '已确认', value: 1 },
    { label: '未确认', value: 2 }
  ],
  BOX_NUMBER_STATUS: [
    { label: '标准', value: 1 },
    { label: '尾箱', value: 2 }
  ],
  IS_TRUNK: [
    { label: '是', value: 2 },
    { label: '否', value: 1 }
  ],
  ANDON_STATUS: [
    { label: '已发起', value: 1 },
    { label: '已签到', value: 2 },
    { label: '已解除', value: 3 }
  ],
  DOWNTIME_STATUS: [
    { label: '自动报警', value: 'device' },
    { label: '手动告警', value: 'andon' },
  ],
  PERSON_TYPE: [
    { label: '确认', value: 'confirm' },
    { label: '检修', value: 'repair' },
  ],
  OPERATE_TYPE: [
    { label: '初判', value: '1' },
    { label: '复判', value: '2' },
  ],
  DEH_OPERATE_TYPE: [
    { label: '人工初判', value: '1' },
    { label: '人工复判', value: '2' },
    { label: '设备初判', value: '3' },
    { label: '设备复判', value: '4' },
  ],
  FIRM_TYPE: [
    { label: 'B', value: 'B' },
    { label: 'L', value: 'L' },
  ],
  COPPEESHEET_TYPE: [
    { label: 'CU8', value: 'CU8' },
    { label: 'CU9', value: 'CU9' },
    { label: 'CU10', value: 'CU10' },
  ],
  DEDUCT_TYPE: [
    { label: '投料', value: 'release' },
    { label: '投料标签', value: 'releaseLabel' },
  ],
  BOX_UNBIND_STATUS: [
    { label: '绑定', value: '0' },
    { label: '解除绑定', value: '1' },
  ],
  UNBIND_STATUS: [
    { label: '绑定', value: true },
    { label: '解除绑定', value: false },
  ],
  GAUGE_TYPE: [
    { label: '报工治具', value: '1' },
    { label: '非报工治具', value: '2' },
  ],
  PART_NO: [
    { label: 'MF202', value: 'MF202' },
    { label: 'NB109', value: 'NB109' },
    { label: 'NI', value: 'NI' },
    { label: 'SUS', value: 'SUS' }
  ],
  PART_NO_PI: [
    { label: 'CU+coeylay', value: 'CU+coeylay' },
    { label: 'NI+coeylay', value: 'NI+coeylay' },
    { label: 'MF202+coeylay', value: 'MF202+coeylay' },
    { label: 'NB109+coeylay', value: 'NB109+coeylay' }
  ],
  LABEL_TYPE: [
    { label: '内箱：金属', value: '1' },
    { label: '内箱：金属+PI', value: '2' },
    { label: '外箱', value: '3' }
  ],
  C0002_LABEL_TYPE: [
    { label: '内箱', value: '1' },
    { label: '外箱', value: '2' }
  ],
  C0015_LABEL_TYPE: [
    { label: '内箱', value: 'NX' },
    { label: '外箱', value: 'WX' }
  ],
  IS_LIMIT: [
    { label: '采用 ', value: '1' },
    { label: '未采用', value: '0' }
  ],
  DEPARTMENT: [
    { label: '工程部 ', value: 1 },
    { label: '品保部', value: 2 }
  ],
  SEARCH_TYPE: [
    { label: 'CU+coeylay', value: 'CU+coeylay' },
    { label: 'NI+coeylay', value: 'NI+coeylay' },
    { label: 'MF202+coeylay', value: 'MF202+coeylay' },
    { label: 'NB109+coeylay', value: 'NB109+coeylay' },
    { label: 'MF202', value: 'MF202' },
    { label: 'NB109', value: 'NB109' },
    { label: 'NI', value: 'NI' },
    { label: 'SUS', value: 'SUS' }
  ],
  SPOT_TYPE: [
    { label: '日点检', value: '1' },
    { label: '月点检', value: '2' },
  ],
  GAUGE_CATEGORY: [
    { label: '治具', value: '1' },
    { label: '模具', value: '2' },
  ],
  IS_WARNING: [
    { label: '是', value: 1 },
    { label: '否', value: 2 }
  ],
  WARNING_TIME: [
    { label: '60', value: 60 },
    { label: '90', value: 90 },
    { label: '120', value: 120 },
    { label: '150', value: 150 },
    { label: '180', value: 180 }

  ],
  POINT_NUMBER: [
    { label: '2', value: '2' },
    { label: '4', value: '4' },
    { label: '6', value: '6' },
    { label: '8', value: '8' },
  ],
  WARNING_STATUS: [
    { label: '已保养', value: 1 },
    { label: '预警中', value: 0 }

  ],
  PI_LABEL_TYPE: [
    { label: '正膜', value: 'A' },
    { label: '反膜', value: 'B' },
  ],
  CROSS_ORDER: [
    { label: '否', value: '0' },
    { label: '是', value: '1' },
  ],
  PT_TYPE: [
    { label: '正膜', value: 'A' },
    { label: '反膜', value: 'B' },
  ],
  LINE_CLASS_STATUS: [
    { label: '1#', value: '1#' },
    { label: '2#', value: '2#' }
  ],
  PRODUCT_TIME_STATUS: [
    { label: 'yyMMdd', value: 'yyMMdd' },
    { label: 'yMMdd', value: 'yMMdd' },
    { label: 'ywwd', value: 'ywwd' }
  ],
  MAIL_STATUS: [
    { label: '预警', value: '1' },
    { label: '工时', value: '2' },
  ],
  ENCODING_TYPE: [
    { label: '机种代码+Bus厂商+Flex厂商+TCO厂商+Rev+生产日期+线体班别+流水号', value: '1' },
    { label: '机种代码+Bus厂商+TCO厂商+生产日期+线体班别+流水号', value: '2' },
    { label: '机种代码+Bus厂商+TCO厂商+生产日期+线体班别+流水号+Rev', value: '3' },
  ],
  QUESTION_TYPE: [
    { label: '图片题', value: '1' },
    { label: '选择题', value: '2' },
    { label: '判断题', value: '3' },
  ],
  PAPER_TYPE: [
    { label: '已创建', value: '1' },
    { label: '已发卷', value: '2' },
    { label: '已收卷', value: '3' },
  ],
  EXAM_TYPE: [
    { label: '未开始', value: '1' },
    { label: '进行中', value: '2' },
    { label: '已交卷', value: '3' },
  ],
  WARNING_TYPE: [
    { label: 'PLC', value: '1' },
    { label: '上位机', value: '1' },
    { label: 'MES', value: '2' },
    { label: '人工上报', value: '3' },
    { label: '其他', value: '4' },
  ],
  IS_REPAINT: [
    { label: '可重绘', value: '1' },
    // { label: '不可', value: '0' },
  ],
  CLASSES_TYPE: [
    { label: '白班', value: '白班' },
    { label: '夜班', value: '夜班' },
  ]
}

Vue.use(Enum, { enumInfo })
