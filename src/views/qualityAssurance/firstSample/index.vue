<template>
  <div class="common-container">
    <div class="laser_title">
      <h2>首样报告</h2>
    </div>
    <custom-form
      ref="weldForm"
      label-width="100px"
      :form-config="codeRepaintFormData"
      :rules="weldRules"
      :model="codeRepaintData"
      :header="true"
      label-position="right"
      footer-align="center"
    >
      <template #materialCode>
        <filter-select
          :disabled="startReport"
          v-model="codeRepaintData.materialCode"
          :options="materialList"
          option-label="code"
          option-value="code"
          @change="materialCodeChange"
        ></filter-select>
      </template>
      <template #workProcedureCode>
        <filter-select
          :disabled="startReport"
          v-model="codeRepaintData.workProcedureCode"
          :options="procedureList"
          option-label="workProcedureName"
          option-value="workProcedureCode"
        ></filter-select>
      </template>
      <template #footer>
        <div style="margin-left: -90px">
          <el-button :disabled="startReport" @click="beginReport">
            开始检验
          </el-button>
          <el-button :disabled="!startReport" @click="stopReport">
            停止检验
          </el-button>
        </div>
      </template>
    </custom-form>
    <el-form
      :model="checkDataEntities"
      ref="dynamicValidateForm"
      :inline="true"
    >
      <div
        v-for="(item, index) in checkDataEntities.arr"
        :key="item.index"
        style="width: 100%; display: flex; margin: 0 30px"
      >
        <el-form-item
          prop="inspectCode"
          label="检验项目"
          :rules="[
            { required: true, message: '请选择检验项目', trigger: 'blur' }
          ]"
        >
          <filter-select
            v-model="item.inspectCode"
            :options="inspectItemList"
            option-label="inspectName"
            option-value="inspectCode"
            @change="inspectItemChange(index)"
          ></filter-select>
        </el-form-item>

        <el-form-item
          prop="inspectNormsId"
          label="规格（mm）"
          :rules="[
            { required: true, message: '请选择规格（mm）', trigger: 'blur' }
          ]"
        >
          <filter-select
            v-model="item.inspectNormsId"
            :options="normsList[index].arr"
            option-label="norms"
            option-value="id"
          ></filter-select>
        </el-form-item>
        <el-form-item label="1">
          <el-input v-model="item.testData1"></el-input>
        </el-form-item>
        <el-form-item label="2">
          <el-input v-model="item.testData2"></el-input>
        </el-form-item>
        <el-form-item label="3">
          <el-input v-model="item.testData3"></el-input>
        </el-form-item>
        <el-form-item label="4">
          <el-input v-model="item.testData4"></el-input>
        </el-form-item>
        <el-form-item label="5">
          <el-input v-model="item.testData5"></el-input>
        </el-form-item>

        <el-form-item
          prop="resul"
          label="判定"
          :rules="[{ required: true, message: '请选择判定', trigger: 'blur' }]"
        >
          <el-select v-model="item.result" placeholder="请选择">
            <el-option
              v-for="item in optionsResult"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item style="width: 15%; margin-top: auto">
          <el-button
            icon="el-icon-minus"
            circle
            @click.prevent="removeDomain(item)"
            v-show="checkDataEntities.arr.length > 1"
          ></el-button>
          <el-button
            icon="el-icon-plus"
            circle
            @click="addDomain"
            v-show="checkDataEntities.arr.length - 1 == index"
          ></el-button>
        </el-form-item>
      </div>
    </el-form>
    <el-form :model="codeRepaintData" label-width="100px" :inline="true">
      <el-form-item label="最终判定" required>
        <el-radio-group v-model="codeRepaintData.finalResult">
          <el-radio label="1">OK</el-radio>
          <el-radio label="0">NG</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="样品图片">
        <el-upload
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
          accept=".emf,.wmf,.pict,.jpeg,.png,.dib,.jpg"
        >
          <el-input
            placeholder="请选择需要引入的文件"
            v-model="measurementDataName"
          >
            <i slot="append" class="el-icon-plus" />
          </el-input>
        </el-upload>
      </el-form-item>
    </el-form>
    <div style="width: 100%; text-align: center">
      <el-button @click="onAdd">提交</el-button>
    </div>
  </div>
</template>
<script>
  import { queryAll } from '@/api/material/material'
  import { queryAllProcedure } from '@/api/qualityAssurance/sizeControl'
  import FilterSelect from '@/components/FilterSelect'
  import { mapGetters } from 'vuex'
  import { allInspectItem } from '@/api/qualityAssurance/inspectItems'
  import { getNorms } from '@/api/qualityAssurance/inspectRule'
  import { add } from '@/api/qualityAssurance/firstSample'
  export default {
    components: { FilterSelect },
    computed: {
      ...mapGetters({
        token: 'user/accessToken',
        username: 'user/username'
      }),
      codeRepaintFormData() {
        return [
          {
            label: '物料编码',
            itemType: 'input',
            prop: 'materialCode',
            hasSlot: true
          },
          {
            label: '工单号',
            itemType: 'input',
            prop: 'orderId',
            disabled: this.startReport
          },
          {
            label: '工站名称',
            itemType: 'input',
            prop: 'workProcedureCode',
            hasSlot: true
          },
          {
            label: '模穴数',
            itemType: 'input',
            prop: 'modHoleNum',
            disabled: this.startReport
          },
          {
            label: '机台号',
            itemType: 'input',
            prop: 'machineCode',
            disabled: this.startReport
          },
          {
            label: '样品数',
            itemType: 'input',
            prop: 'sampleNum',
            disabled: true
          },
          {
            label: '材料',
            itemType: 'input',
            prop: 'material',
            disabled: this.startReport
          },
          {
            label: '检验员',
            itemType: 'input',
            prop: 'verifier',
            disabled: this.startReport
          }
        ]
      }
    },

    data() {
      return {
        aaa: 1,
        lastScanStr: undefined,
        codeRepaintData: {
          materialCode: '',
          orderId: '',
          workProcedureCode: '',
          modHoleNum: '',
          machineCode: '',
          material: 'Cu+Coverlay',
          verifier: '',
          sampleNum: 5,
          finalResult: '1',
          fileAddress: '',
          checkDataEntities: []
        },
        startReport: false,
        reporting: false,
        materialList: [],
        procedureList: [],
        uploadParam: {},
        pdfFileList: [],
        measurementDataName: '',
        weldRules: {
          materialCode: [
            { required: true, message: '物料编码不能为空', trigger: 'change' }
          ],
          orderId: [
            { required: true, message: '工单号不能为空', trigger: 'change' }
          ],
          workProcedureCode: [
            { required: true, message: '工序不能为空', trigger: 'change' }
          ],
          material: [
            { required: true, message: '材料不能为空', trigger: 'change' }
          ],
          verifier: [
            { required: true, message: '检验员不能为空', trigger: 'change' }
          ]
        },
        inspectItemList: [],
        checkDataEntities: {
          arr: [
            {
              inspectCode: '',
              inspectNormsId: '',
              result: '',
              testData1: '',
              testData2: '',
              testData3: '',
              testData4: '',
              testData5: ''
            }
          ]
        },
        normsList: [
          {
            arr: []
          }
        ],
        optionsResult: [
          {
            value: '1',
            label: 'OK'
          },
          {
            value: '0',
            label: 'NG'
          }
        ]
      }
    },
    mounted() {
      this.initMaterialList()
      this.initInspectItem()
      this.codeRepaintData.verifier = this.username
    },
    methods: {
      initInspectItem() {
        allInspectItem().then((res) => {
          this.inspectItemList = res.data
        })
      },
      inspectItemChange(i) {
        this.checkDataEntities.arr[i].inspectNormsId = ''
        let data = {
          inspectCode: this.checkDataEntities.arr[i].inspectCode
        }
        getNorms(data).then((res) => {
          this.normsList[i].arr = res.data
        })
      },
      stopReport() {
        this.$confirm('确定停止检验吗？', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        })
          .then(() => {
            this.startReport = false
            this.resetData()
          })
          .catch(() => {})
      },
      beginReport() {
        if (!this.codeRepaintData.materialCode) {
          return this.$message.error('选择物料编码!')
        }
        if (!this.codeRepaintData.orderId) {
          return this.$message.error('请输入工单号!')
        }
        if (!this.codeRepaintData.workProcedureCode) {
          return this.$message.error('请选择工站!')
        }
        if (!this.codeRepaintData.material) {
          return this.$message.error('请输入材料!')
        }
        if (!this.codeRepaintData.verifier) {
          return this.$message.error('请输入检验员!')
        }
        this.startReport = true
      },
      resetData() {
        this.lastScanStr = undefined
        this.reporting = false
      },
      initMaterialList() {
        queryAll().then((res) => {
          this.materialList = res.data
        })
      },
      initProcedureList(code) {
        let data = {
          materialCode: code
        }
        queryAllProcedure(data).then((res) => {
          this.procedureList = res.data
        })
      },
      materialCodeChange(data) {
        this.initProcedureList(data)
      },
      removeDomain(item) {
        let index = this.checkDataEntities.arr.indexOf(item)
        if (index !== -1) {
          this.checkDataEntities.arr.splice(index, 1)
        }
      },
      addDomain() {
        this.checkDataEntities.arr.push({
          inspectCode: '',
          inspectNormsId: '',
          result: '',
          testData1: '',
          testData2: '',
          testData3: '',
          testData4: '',
          testData5: ''
        }),
          this.normsList.push({ arr: [] })
      },
      handleSuccessPdf(response, file) {
        if (response.success) {
          this.codeRepaintData.fileAddress = response.data.fileAddress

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
        this.measurementDataName = row.measurementDataName
      },

      //提交
      async onAdd() {
        if (!this.startReport) {
          return this.$message.error('请先开始检查')
        }
        for (let i = 0; i < this.checkDataEntities.arr.length; i++) {
          if (!this.checkDataEntities.arr[i].inspectCode) {
            return this.$message.error('请选择检验项目')
          }
          if (!this.checkDataEntities.arr[i].inspectNormsId) {
            return this.$message.error('请选择规格')
          }
          if (!this.checkDataEntities.arr[i].result) {
            return this.$message.error('请选择判定')
          }
        }
        this.codeRepaintData.checkDataEntities = this.checkDataEntities.arr
        let data = this.codeRepaintData
        add(data).then((res) => {
          return this.$message.success('提交成功')
        })
      }
    }
  }
</script>

<style scoped>
  .laser_title {
    margin-top: -15px;
  }
</style>
