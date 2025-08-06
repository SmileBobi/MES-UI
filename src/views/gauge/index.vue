<template>
  <div>
    <curd-page
      ref="pageRef"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :add-form-config="addFormConfig"
      :add-form-data="addFormData"
      :add-form-rules="addFormRules"
      :add-function="addFunction"
      :update-form-config="updateFormConfig"
      :update-form-rules="updateFormRules"
      :update-function="editFunction"
      :details-form-config="detailsFormConfig"
      :header-action="false"
      :del-function="delRow"
      export-identifier="gaugeExport"
      export-file-name="治具数据"
      :checkbox="true"
      @onSelect="checkboxSelect"
      :update-btn-is-clickable="updateIsClick"
      curdFormLabelWidth="130px"
      operationWidth="450px"
      :add-form-slots="addFormSlots"
      :edit-form-slots="updateFormSlots"
      @operationChange="operationChange"
      @add-success="submitSuccess"
      @edit-success="submitSuccess"
      :addFormColumn="2"
      :update-form-column="2"
      dialogWidth="1050px"
      @reset="dialogReset()"
    >
      <template v-slot:sheetCode="scope">
        <!-- <form-upload accept=".xlsx" :url="url"></form-upload> -->
        <filter-select
          v-model="addFormData.sheetCode"
          v-if="operation === 'add'"
          :options="gaugeSheetList"
          option-label="sheetName"
          option-value="sheetCode"
        ></filter-select>
        <filter-select
          v-model="scope.form.sheetCode"
          :options="gaugeSheetList"
          v-if="operation === 'update'"
          option-label="sheetName"
          option-value="sheetCode"
        ></filter-select>
      </template>
      <template v-slot:measurementDataAddress="scope">
        <!-- <form-upload accept=".xlsx" :url="url"></form-upload> -->
        <el-upload
          v-if="operation === 'add'"
          action="fm-service/fm/gaugeUpload"
          :data="uploadParam"
          ref="uploadpdf"
          nam="file"
          :file-list="pdfFileList"
          :show-file-list="false"
          :on-success="handleSuccessPdf"
          :on-change="handleFileChangePdf"
          :on-error="handleErrorPdf"
          :headers="{ token: token }"
          accept=".pdf"
        >
          <el-input
            placeholder="请选择需要引入的文件"
            v-model="measurementDataName"
          >
            <i slot="append" class="el-icon-plus" />
          </el-input>
        </el-upload>
        <el-upload
          v-if="operation === 'update'"
          action="fm-service/fm/gaugeUpload"
          :data="uploadParam"
          ref="uploadpdf"
          nam="file"
          :file-list="pdfEdit(scope.form)"
          :show-file-list="false"
          :on-success="handleSuccessPdf"
          :on-change="handleFileChangePdf"
          :on-error="handleErrorPdf"
          :headers="{ token: token }"
          accept=".pdf"
        >
          <el-input
            placeholder="请选择需要引入的文件"
            v-model="measurementDataName"
          >
            <i slot="append" class="el-icon-plus" />
          </el-input>
        </el-upload>
      </template>
      <template v-slot:machineCode="scope">
        <filter-select
          v-model="addFormData.machineCode"
          v-if="operation === 'add'"
          :options="machineTypeList"
          option-label="name"
          option-value="machineTypeId"
        ></filter-select>
        <filter-select
          v-model="scope.form.machineCode"
          :options="machineTypeList"
          v-if="operation === 'update'"
          option-label="name"
          option-value="machineTypeId"
        ></filter-select>
      </template>
      <template v-slot:procedureCode="scope">
        <filter-select
          v-model="addFormData.procedureCode"
          v-if="operation === 'add'"
          :options="procedureList"
          option-label="label"
          option-value="value"
        ></filter-select>
        <filter-select
          v-model="scope.form.procedureCode"
          :options="procedureList"
          v-if="operation === 'update'"
          option-label="label"
          option-value="value"
        ></filter-select>
      </template>
      <template #more-actions>
        <batch-handler
          :batch-handle-fun="batchHandleFun"
          :selected-data="selected"
          :is-review="false"
          identifying="gaugeCode"
          @curdQuery="curdQuery"
        ></batch-handler>

        <el-button
          :disabled="processDis"
          style="margin-left: 10px"
          @click="onProcesst"
        >
          审核
        </el-button>
        <!-- <el-button @click="onBatchHandleUseCount">使用数维护</el-button> -->
      </template>
      <template #more-operations="scope">
        <gauge-operate :row="scope.row" @curdQuery="curdQuery"></gauge-operate>
      </template>
    </curd-page>

    <el-dialog
      title="使用数维护"
      :visible.sync="usageDialogVisible"
      width="40%"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <el-form
        ref="roleForm"
        :model="usageData"
        size="medium"
        label-width="120px"
      >
        <el-form-item label="本次使用次数" required>
          <el-input
            v-model="usageData.useCount"
            placeholder="请输入内容"
          ></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click.native.preven="onUsageSubmit()">确定</el-button>
      </span>
    </el-dialog>
    <el-dialog
      title="处理结果"
      :visible.sync="batchDialogVisible"
      @close="batchResultClose"
      width="40%"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <p>
        总数：{{ batchData.total }},成功：{{ batchData.successCount }},失败：{{
          batchData.failCount
        }}
      </p>
      <custom-table
        :columns="batchTableColumns"
        :data="batchData.resultInfo"
        :serial-number="true"
        toolbar
      />
      <span slot="footer" class="dialog-footer">
        <el-button @click="batchDialogVisible = false">确定</el-button>
      </span>
    </el-dialog>
    <el-dialog
      title="审核"
      :visible.sync="processDialogVisible"
      width="800"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <h2>制造审核</h2>
      <div class="processDialog">
        <div>
          <p>
            审核状态：{{
              processData.makeData.reviewStatus == '1' ? '已审核' : '未审核'
            }}
          </p>
          <div style="display: flex">
            <p style="flex: 1">
              审核人：{{ processData.makeData.createUserName }}
            </p>
            <p style="flex: 1">
              审核时间：{{ processData.makeData.createTime }}
            </p>
          </div>
        </div>
        <el-button
          type="primary"
          v-permissions="'MakeProcess'"
          @click.native.preven="onProcessSubmit(1)"
          :disabled="processData.makeData.reviewStatus == 1"
        >
          审核
        </el-button>
      </div>
      <h2>品质审核</h2>
      <div class="processDialog">
        <div>
          <p>
            审核状态：{{
              processData.makeData.reviewStatus == '1' ? '已审核' : '未审核'
            }}
          </p>
          <div style="display: flex">
            <p style="flex: 1">
              审核人：{{ processData.qualityData.createUserName }}
            </p>
            <p style="flex: 1">
              审核时间：{{ processData.qualityData.createTime }}
            </p>
          </div>
        </div>
        <el-button
          type="primary"
          @click.native.preven="onProcessSubmit(2)"
          v-permissions="'QualityProcess'"
          :disabled="processData.qualityData.reviewStatus == 1"
        >
          审核
        </el-button>
      </div>
      <h2>生计/工程审核</h2>
      <div class="processDialog">
        <div style="flex: 1">
          <p>
            审核状态：{{
              processData.projectData.reviewStatus == '1' ? '已审核' : '未审核'
            }}
          </p>
          <div style="display: flex">
            <p style="flex: 1">
              审核人：{{ processData.projectData.createUserName }}
            </p>
            <p style="flex: 1">
              审核时间：{{ processData.projectData.createTime }}
            </p>
          </div>
        </div>
        <el-button
          type="primary"
          v-permissions="'ProjectProcess'"
          @click.native.preven="onProcessSubmit(3)"
          :disabled="processData.projectData.reviewStatus == 1"
        >
          审核
        </el-button>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click.native.preven="processDialogVisible = false">
          确定
        </el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import {
    pageQuery,
    add,
    edit,
    del,
    batchHandle,
    batchHandleUseCount,
    getGaugeReviewsByGaugeCode,
    gaugeReview,
    gaugeSheetAll
  } from '@/api/gauge'
  import { allMachineType } from '@/api/machineType'
  import { queryAll } from '@/api/workProcedure/workProcedure'
  import { mapGetters } from 'vuex'
  import FilterSelect from '@/components/FilterSelect'
  export default {
    name: 'Workshop',
    components: {
      FilterSelect
    },
    data() {
      const validChar = (rule, value, callback) => {
        if (value !== '') {
          const rule = /^[A-Za-z0-9]/
          if (!rule.test(value)) {
            callback(new Error('治具编码只支持数字和英文！'))
          } else {
            callback()
          }
        }
      }
      const validNumber = (rule, value, callback) => {
        if (value !== '') {
          const rule = /^[0-9]+$/
          if (!rule.test(value)) {
            callback(new Error('序列号上限只支持正整数！'))
          } else {
            callback()
          }
        }
      }
      return {
        operation: '',
        selectData: '',
        selected: [],
        maintItem: [],
        pageQueryFunction: pageQuery,
        addFunction: add,
        editFunction: edit,
        batchHandleFun: batchHandle,
        processDis: true,
        queryFormData: {
          gaugeName: '',
          gaugeCode: '',
          status: null,
          gaugeStatus: null,
          workshopId: '',
          createTimeInterval: [],
          createNickname: '',
          gaugeType: '',
          category: ''
        },
        tableColumns: [
          { label: '治具编号', prop: 'gaugeCode', width: 160, fixed: true },
          { label: '治具名称', prop: 'gaugeName', width: 160, fixed: true },
          {
            label: '模治具类别',
            prop: 'category',
            enumType: 'GAUGE_CATEGORY',
            width: 100
          },
          { label: '治具类别', prop: 'gaugeType', enumType: 'GAUGE_TYPE' },
          { label: '单据状态', prop: 'statusDesc', width: 80 },
          { label: '序列号上限', prop: 'serialNumberUpperLimit', width: 100 },
          { label: '穴数', prop: 'cavity', width: 80 },
          { label: '所属工序', prop: 'procedureName', width: 80 },
          { label: '所属机种', prop: 'machineName', width: 80 },
          { label: '良率下限', prop: 'yieldFloor', width: 80 },
          { label: '治具状态', prop: 'gaugeStatusDesc', width: 80 },
          { label: '保养周期', prop: 'maintainCycle', width: 80 },
          {
            label: '保养预警阈值（%）',
            prop: 'maintenanceWarningThreshold',
            width: 150
          },
          { label: '当前使用次数', prop: 'useCount', width: 110 },
          { label: '使用次数报工时间', prop: 'lastUseDate', width: 140 },

          { label: '上次保养次数', prop: 'lastMaintainCount', width: 110 },
          { label: '下次保养次数', prop: 'estimateMaintainCount', width: 110 },
          {
            label: '距离下次保养还剩次数',
            prop: 'surplusUseCount',
            width: 160
          },
          {
            label: '制作日期',
            prop: 'creationDate',
            width: 100
          },
          {
            label: '治具寿命上限',
            prop: 'lifeUpperLimit',
            width: 110
          },
          { label: '创建时间', prop: 'createTime', width: 160 },
          { label: '创建人', prop: 'createUserName', width: 80 },
          { label: '验收时间', prop: 'acceptTime', width: 100 },
          {
            label: '验收人',
            prop: 'acceptanceUserName',
            width: 80
          },
          {
            label: '图纸',
            prop: 'gaugeSheetAddress',
            width: 80,
            type: 'button'
          },
          {
            label: '测量数据',
            prop: 'measurementDataAddress',
            width: 80,
            type: 'button'
          },
          { label: '修改人', prop: 'updateUserName', width: 80 }
        ],
        addFormData: {
          gaugeCode: '',
          gaugeName: '',
          serialNumberUpperLimit: '',
          yieldFloor: '',
          maintainCycle: '',
          gaugeType: '',
          lifeUpperLimit: '',
          sheetCode: '',
          measurementDataAddress: '',
          measurementDataName: '',
          creationDate: '',
          maintenanceWarningThreshold: '',
          cavity: '',
          machineCode: '',
          procedureCode: '',
          category: ''
        },
        addFormRules: {
          gaugeCode: [
            { required: true, message: '治具编号不能为空', trigger: 'blur' },
            {
              min: 2,
              max: 30,
              message: '治具编号长度在 2 到 30 个字符',
              trigger: 'blur'
            },
            { validator: validChar, trigger: 'blur' }
          ],
          gaugeName: [
            { required: true, message: '治具名称不能为空', trigger: 'blur' },
            {
              min: 2,
              max: 50,
              message: '治具名称长度在 2 到 50 个字符',
              trigger: 'blur'
            }
          ],
          serialNumberUpperLimit: [
            { required: true, message: '序列号上限不能为空', trigger: 'blur' },
            { validator: validChar, trigger: 'blur' }
          ],
          yieldFloor: [
            { required: true, message: '良率下限不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value <= 0 || value >= 100) {
                  callback(
                    new Error('良率下限为0到100之间整数，不可输入非数字')
                  )
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ],
          maintainCycle: [
            { required: true, message: '保养周期不能为空', trigger: 'blur' },
            { validator: validNumber, trigger: 'blur' }
          ],
          category: [
            { required: true, message: '模治具类别不能为空', trigger: 'blur' }
          ],
          gaugeType: [
            { required: true, message: '治具类别不能为空', trigger: 'blur' }
          ],
          lifeUpperLimit: [
            {
              required: true,
              message: '治具寿命上限不能为空',
              trigger: 'blur'
            },
            { validator: validNumber, trigger: 'blur' }
          ],

          machineCode: [
            { required: true, message: '所属机种不能为空', trigger: 'blur' }
          ],
          procedureCode: [
            { required: true, message: '所属工序不能为空', trigger: 'blur' }
          ],
          cavity: [
            { required: true, message: '穴数不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value <= 0 || value >= 100) {
                  callback(new Error('穴数为1到100之间整数，不可输入非数字'))
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ],
          maintenanceWarningThreshold: [
            { required: true, message: '保养预警阈值不能为空', trigger: 'blur' }
          ]
        },
        addFormSlots: [
          {
            slotName: 'sheetCode',
            curdSlotName: 'sheetCode'
          },
          {
            slotName: 'measurementDataAddress',
            curdSlotName: 'measurementDataAddress'
          },
          {
            slotName: 'machineCode',
            curdSlotName: 'machineCode'
          },
          {
            slotName: 'procedureCode',
            curdSlotName: 'procedureCode'
          }
        ],
        updateFormSlots: [
          {
            slotName: 'sheetCode',
            curdSlotName: 'sheetCode'
          },
          {
            slotName: 'measurementDataAddress',
            curdSlotName: 'measurementDataAddress'
          },
          {
            slotName: 'machineCode',
            curdSlotName: 'machineCode'
          },
          {
            slotName: 'procedureCode',
            curdSlotName: 'procedureCode'
          }
        ],
        updateFormRules: {
          gaugeCode: [
            { required: true, message: '治具编号不能为空', trigger: 'blur' },
            {
              min: 2,
              max: 30,
              message: '治具编号长度在 2 到 30 个字符',
              trigger: 'blur'
            },
            { validator: validChar, trigger: 'blur' }
          ],
          gaugeName: [
            { required: true, message: '治具名称不能为空', trigger: 'blur' },
            {
              min: 2,
              max: 50,
              message: '治具名称长度在 2 到 50 个字符',
              trigger: 'blur'
            }
          ],
          serialNumberUpperLimit: [
            { required: true, message: '序列号上限不能为空', trigger: 'blur' },
            { validator: validChar, trigger: 'blur' }
          ],
          category: [
            { required: true, message: '模治具类别不能为空', trigger: 'blur' }
          ],
          yieldFloor: [
            { required: true, message: '良率下限不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value <= 0 || value >= 100) {
                  callback(
                    new Error('良率下限为0到100之间整数，不可输入非数字')
                  )
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ],
          maintainCycle: [
            { required: true, message: '保养周期不能为空', trigger: 'blur' },
            { validator: validNumber, trigger: 'blur' }
          ],
          gaugeType: [
            { required: true, message: '治具类别不能为空', trigger: 'blur' }
          ],
          lifeUpperLimit: [
            {
              required: true,
              message: '治具寿命上限不能为空',
              trigger: 'blur'
            },
            { validator: validNumber, trigger: 'blur' }
          ],

          machineCode: [
            { required: true, message: '所属机种不能为空', trigger: 'blur' }
          ],
          procedureCode: [
            { required: true, message: '所属工序不能为空', trigger: 'blur' }
          ],
          cavity: [
            { required: true, message: '穴数不能为空', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[0-9]*$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value) || value <= 0 || value >= 100) {
                  callback(new Error('穴数为1到100之间整数，不可输入非数字'))
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ],
          maintenanceWarningThreshold: [
            { required: true, message: '保养预警阈值不能为空', trigger: 'blur' }
          ]
        },
        usageData: { useCount: '' },
        usageDialogVisible: false,
        batchDialogVisible: false,
        processDialogVisible: false,
        batchData: {
          total: 0,
          failCount: 0,
          successCount: 0,
          resultInfo: []
        },
        batchTableColumns: [
          { label: '单据编号', prop: 'gaugeCode', width: 120 },
          { label: '单据状态', prop: 'result', width: 120 },
          { label: '信息', prop: 'message' }
        ],
        uploadParam: {},
        xlsxFileList: [],
        pdfFileList: [],
        measurementDataName: '',
        procedureList: [],
        machineTypeList: [],
        gaugeSheetList: [],
        processData: {
          makeData: {},
          qualityData: {},
          projectData: {}
        }
      }
    },
    computed: {
      ...mapGetters({
        token: 'user/accessToken'
      }),
      addFormConfig() {
        return [
          { itemType: 'input', prop: 'gaugeCode', label: '治具编号' },
          { itemType: 'input', prop: 'gaugeName', label: '治具名称' },
          {
            itemType: 'input',
            prop: 'procedureCode',
            label: '所属工序',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'machineCode',
            label: '所属机种',
            hasSlot: true
          },
          { itemType: 'input', prop: 'cavity', label: '穴数' },
          {
            itemType: 'input',
            prop: 'serialNumberUpperLimit',
            label: '序列号上限',
            type: 'int'
          },
          { itemType: 'input', prop: 'yieldFloor', label: '良率下限' },
          { itemType: 'input', prop: 'maintainCycle', label: '保养周期' },
          {
            itemType: 'select',
            prop: 'category',
            label: '模治具类别',
            enum: 'GAUGE_CATEGORY'
          },
          {
            itemType: 'select',
            prop: 'gaugeType',
            label: '治具类别',
            enum: 'GAUGE_TYPE'
          },
          {
            itemType: 'input',
            prop: 'lifeUpperLimit',
            label: '治具寿命上限',
            type: 'int'
          },
          {
            itemType: 'input',
            prop: 'maintenanceWarningThreshold',
            label: '保养预警阈值(%)',
            type: 'int'
          },
          {
            label: '制作日期',
            itemType: 'datePicker',
            prop: 'creationDate',
            type: 'date',
            valueFormat: 'yyyy-MM-dd'
          },
          {
            itemType: 'input ',
            prop: 'sheetCode',
            label: '治具图纸',
            hasSlot: true
          },
          {
            itemType: 'uploads ',
            prop: 'measurementDataAddress',
            label: '测量数据',
            hasSlot: true
          }
        ]
      },
      updateFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'gaugeCode',
            label: '治具编号',
            disabled: true
          },
          { itemType: 'input', prop: 'gaugeName', label: '治具名称' },
          {
            itemType: 'input',
            prop: 'procedureCode',
            label: '所属工序',
            hasSlot: true
          },
          {
            itemType: 'input',
            prop: 'machineCode',
            label: '所属机种',
            hasSlot: true
          },
          { itemType: 'input', prop: 'cavity', label: '穴数' },
          {
            itemType: 'input',
            prop: 'serialNumberUpperLimit',
            label: '序列号上限',
            type: 'int'
          },
          { itemType: 'input', prop: 'yieldFloor', label: '良率下限' },
          { itemType: 'input', prop: 'maintainCycle', label: '保养周期' },
          {
            itemType: 'select',
            prop: 'category',
            label: '模治具类别',
            enum: 'GAUGE_CATEGORY'
          },
          {
            itemType: 'select',
            prop: 'gaugeType',
            enum: 'GAUGE_TYPE',
            label: '治具类别'
          },
          {
            itemType: 'input',
            prop: 'lifeUpperLimit',
            label: '治具寿命上限',
            type: 'int'
          },
          {
            label: '制作日期',
            itemType: 'datePicker',
            prop: 'creationDate',
            type: 'date',
            valueFormat: 'yyyy-MM-dd'
          },
          {
            itemType: 'input',
            prop: 'maintenanceWarningThreshold',
            label: '保养预警阈值(%)',
            type: 'int'
          },
          {
            itemType: 'input ',
            prop: 'sheetCode',
            label: '治具图纸',
            hasSlot: true
          },
          {
            itemType: 'uploads ',
            prop: 'measurementDataAddress',
            label: '测量数据',
            hasSlot: true
          }
        ]
      },
      detailsFormConfig() {
        return [
          { itemType: 'input', prop: 'gaugeCode', label: '治具编号' },
          { itemType: 'input', prop: 'gaugeName', label: '治具名称' },
          {
            itemType: 'input',
            prop: 'serialNumberUpperLimit',
            label: '序列号上限'
          },
          { itemType: 'input', prop: 'yieldFloor', label: '良率下限' },
          {
            itemType: 'select',
            prop: 'status',
            label: '单据状态',
            enum: 'REVIEW_STATUS',
            disabled: true
          },
          {
            itemType: 'select',
            prop: 'status',
            label: '治具状态',
            enum: 'GAUGE_STATUS',
            disabled: true
          }
        ]
      },
      queryFormConfig() {
        return [
          { itemType: 'input', prop: 'gaugeCode', placeholder: '治具编号' },
          { itemType: 'input', prop: 'gaugeName', placeholder: '治具名称' },
          {
            itemType: 'select',
            prop: 'category',
            placeholder: '模治具类别',
            enum: 'GAUGE_CATEGORY'
          },
          {
            itemType: 'select',
            prop: 'status',
            placeholder: '单据状态',
            enum: 'REVIEW_STATUS'
          },
          {
            itemType: 'select',
            prop: 'gaugeStatus',
            placeholder: '治具状态',
            enum: 'GAUGE_STATUS'
          },

          {
            itemType: 'select',
            prop: 'gaugeType',
            placeholder: '治具类别',
            enum: 'GAUGE_TYPE'
          },
          { itemType: 'input', prop: 'createNickname', placeholder: '创建人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ]
      }
    },
    created() {
      this.initProcedureList()
      this.initMachineType()
      this.initGaugeSheetList()
    },
    methods: {
      operationChange(operation) {
        this.operation = operation
        console.log('operation:', operation)
      },
      initProcedureList() {
        queryAll().then((res) => {
          this.procedureList = res.data.map((item) => {
            return {
              label: item.name + ',' + item.code,
              value: item.code
            }
          })
          // this.procedureList = res.data
        })
      },
      initMachineType() {
        allMachineType().then((res) => {
          this.machineTypeList = res.data
        })
      },
      initGaugeSheetList() {
        gaugeSheetAll().then((res) => {
          this.gaugeSheetList = res.data
        })
      },
      curdQuery() {
        this.$refs.pageRef.query(this.queryFormData)
      },
      checkboxSelect(data) {
        this.selected = data
        if (data.length == 1) {
          this.processDis = false
        } else {
          this.processDis = true
        }
      },
      updateIsClick: function (val) {
        let element = this.$enum.getEnumList('REVIEW_STATUS')
        return element && element[0].value === val.status
      },
      delRow(data) {
        let param = {
          gaugeCode: data.gaugeCode
        }
        return del(param)
      },
      onBatchHandleUseCount() {
        if (this.selected.length == 0) {
          return this.$message.error('请选择治具')
        }
        this.usageDialogVisible = true
      },
      onUsageSubmit() {
        let data = []
        this.selected.forEach((item) => {
          data.push(item.gaugeCode)
        })
        let param = {
          identifyingList: data,
          useCount: this.usageData.useCount
        }
        batchHandleUseCount(param).then((res) => {
          this.usageDialogVisible = false
          this.usageData.useCount = ''
          this.batchData = res.data
          this.batchDialogVisible = true
        })
        console.log(data)
      },
      onProcesst() {
        let data = {
          gaugeCode: this.selected[0].gaugeCode
        }
        getGaugeReviewsByGaugeCode(data).then((res) => {
          this.processData = {
            makeData: {},
            qualityData: {},
            projectData: {}
          }
          if (res.data.length > 0) {
            res.data.forEach((item) => {
              if (item.reviewType == 1) {
                this.processData.makeData = item
              }
              if (item.reviewType == 2) {
                this.processData.qualityData = item
              }
              if (item.reviewType == 3) {
                this.processData.projectData = item
              }
            })
          }
          this.processDialogVisible = true
        })
      },
      onProcessSubmit(type) {
        let data = {
          gaugeCode: this.selected[0].gaugeCode,
          gaugeName: this.selected[0].gaugeName,
          reviewStatus: 1,
          reviewType: type
        }
        gaugeReview(data).then((res) => {
          console.log(res)
          this.processDialogVisible = false
          this.curdQuery()
        })
      },
      batchResultClose() {
        this.curdQuery()
        this.batchData = {
          total: 0,
          failCount: 0,
          successCount: 0,
          resultInfo: []
        }
      },

      handleSuccessPdf(response, file) {
        if (response.success) {
          console.log('response', response)
          if (this.operation === 'add') {
            this.addFormData.measurementDataAddress = response.data.fileAddress
            this.addFormData.measurementDataName =
              response.data.originalFileName
          } else {
            this.$refs.pageRef.updateFormData.measurementDataAddress =
              response.data.fileAddress
            this.$refs.pageRef.updateFormData.measurementDataName =
              response.data.originalFileName
          }
          this.$baseMessage('上传成功', 'success')
        } else {
          this.$baseMessage('上传失败 ' + response.message, 'error')
          file.status = 'ready'
        }
      },
      handleFileChangePdf(file, fileList) {
        this.measurementDataName = file.name
        if (fileList.length > 0) {
          this.pdfFileList = [fileList[fileList.length - 1]]
        }
      },
      handleErrorPdf(err) {
        this.$baseMessage('系统异常' + err, 'error')
      },
      pdfEdit(row) {
        console.log('11111')
        this.measurementDataName = row.measurementDataName
      },
      dialogReset() {
        this.submitSuccess()
      },
      submitSuccess() {
        this.measurementDataName = ''
        this.xlsxFileList = []
        this.pdfFileList = []
        this.addFormData.measurementDataAddress = ''
        this.addFormData.measurementDataName = ''
      }
    }
  }
</script>

<style scoped>
  .processDialog {
    display: flex;
    align-items: center;
    font-size: 16px;
  }
  .processDialog div {
    flex: 1;
  }
</style>
