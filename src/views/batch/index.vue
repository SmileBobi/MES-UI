<template>
  <div class="common-container">
    <div class="laser_title">
      <h2>批量查询</h2>
    </div>
    <div>
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane label="导出报工数据" name="code">
          <el-form :inline="true" class="demo-form-inline">
            <el-form-item label="工序">
              <filter-select
                v-model="materialCode"
                :options="materialList"
                option-label="label"
                option-value="value"
                style="width: 300px"
              ></filter-select>
            </el-form-item>

            <el-form-item label="引入文件" style="margin-left: 50px">
              <el-upload
                :action="action"
                :data="uploadParamCode"
                ref="uploadCode"
                nam="file"
                :auto-upload="false"
                :multiple="false"
                :file-list="fileList"
                :show-file-list="false"
                :on-success="handleSuccess"
                :on-change="handleFileChange"
                :on-error="handleError"
                :before-upload="handleBeforeUpload"
                :headers="{ token: token }"
                accept=".xls,.xlsx"
              >
                <el-input
                  style="width: 400px"
                  placeholder="请选择需要引入的文件"
                  v-model="fileName"
                >
                  <i slot="append" class="el-icon-plus" />
                </el-input>
              </el-upload>
            </el-form-item>
          </el-form>
          <flex
            inline
            justify="center"
            align-items="center"
            style="margin-top: 20px"
          >
            <el-button @click="exportData(1)" style="width: 100px">
              导出
            </el-button>
          </flex>
          <flex inline align-items="center" style="margin-top: 20px">
            说明：数据文件须符合模板要求，若无模板请
            <el-button
              type="text"
              @click="downloadTemplateFile('BatchCodeQueryImport')"
            >
              下载引入模板
            </el-button>
          </flex>
        </el-tab-pane>

        <el-tab-pane label="导出报工时间" name="data">
          <el-form :inline="true" class="demo-form-inline">
            <el-form-item label="引入文件">
              <el-upload
                :action="action"
                ref="uploadData"
                nam="file"
                :auto-upload="false"
                :multiple="false"
                :file-list="fileList"
                :show-file-list="false"
                :on-success="handleSuccess"
                :on-change="handleFileChange"
                :on-error="handleError"
                :before-upload="handleBeforeUpload"
                :headers="{ token: token }"
                accept=".xls,.xlsx"
              >
                <el-input
                  style="width: 400px"
                  placeholder="请选择需要引入的文件"
                  v-model="fileName"
                >
                  <i slot="append" class="el-icon-plus" />
                </el-input>
              </el-upload>
            </el-form-item>
          </el-form>
          <flex
            inline
            justify="center"
            align-items="center"
            style="margin-top: 20px"
          >
            <el-button @click="exportData(2)" style="width: 100px">
              导出
            </el-button>
          </flex>
          <flex inline align-items="center" style="margin-top: 20px">
            说明：数据文件须符合模板要求，若无模板请
            <el-button
              type="text"
              @click="downloadTemplateFile('BatchCodeQueryImport')"
            >
              下载引入模板
            </el-button>
          </flex>
        </el-tab-pane>
        <el-tab-pane label="喷码二次重绘" name="repaint ">
          <el-form :inline="true" class="demo-form-inline">
            <el-form-item label="引入文件">
              <el-upload
                :action="action"
                :data="uploadParamRepaint"
                ref="uploadRepaint"
                nam="file"
                :auto-upload="false"
                :multiple="false"
                :file-list="fileList"
                :show-file-list="false"
                :on-success="handleSuccess"
                :on-change="handleFileChange"
                :on-error="handleError"
                :before-upload="handleBeforeUpload"
                :headers="{ token: token }"
                accept=".xls,.xlsx"
              >
                <el-input
                  style="width: 400px"
                  placeholder="请选择需要引入的文件"
                  v-model="fileName"
                >
                  <i slot="append" class="el-icon-plus" />
                </el-input>
              </el-upload>
            </el-form-item>
          </el-form>
          <flex
            inline
            justify="center"
            align-items="center"
            style="margin-top: 20px"
          >
            <el-button @click="exportData(3)" style="width: 100px">
              导入
            </el-button>
          </flex>
          <flex inline align-items="center" style="margin-top: 20px">
            说明：数据文件须符合模板要求，若无模板请
            <el-button
              type="text"
              @click="downloadTemplateFile('codeSecondaryRepaintImport')"
            >
              下载引入模板
            </el-button>
          </flex>
        </el-tab-pane>
        <el-tab-pane label="351X改报工时间" name="edit">
          <el-form>
            <el-form-item label="引入文件" style="margin-left: 50px">
              <el-upload
                action="/fm-service/excel/changeDate"
                :data="uploadParamEdit"
                ref="uploadEdit"
                nam="file"
                :auto-upload="false"
                :multiple="false"
                :file-list="fileList"
                :show-file-list="false"
                :on-success="handleSuccess"
                :on-change="handleFileChange"
                :on-error="handleError"
                :before-upload="handleBeforeUpload"
                :headers="{ token: token }"
                accept=".xls,.xlsx"
              >
                <el-input
                  style="width: 400px"
                  placeholder="请选择需要引入的文件"
                  v-model="fileName"
                >
                  <i slot="append" class="el-icon-plus" />
                </el-input>
              </el-upload>
            </el-form-item>
            <el-form-item
              v-for="(domain, index) in times.arr"
              :key="domain.key"
              style="margin-left: 50px"
            >
              <el-date-picker
                v-model="domain.startTimeInterval"
                type="datetimerange"
                value-format="yyyy-MM-dd HH:mm:ss"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                @change="changeTime(domain)"
              ></el-date-picker>
              <el-button
                style="margin-left: 20px"
                icon="el-icon-plus"
                circle
                @click="addDomain(domain)"
              ></el-button>
              <el-button
                icon="el-icon-delete"
                circle
                @click="removeDomain(domain)"
              ></el-button>
            </el-form-item>
          </el-form>
          <flex
            inline
            justify="center"
            align-items="center"
            style="margin-top: 20px"
          >
            <el-button @click="exportData(4)" style="width: 100px">
              导入
            </el-button>
          </flex>
          <flex inline align-items="center" style="margin-top: 20px">
            说明：数据文件须符合模板要求，若无模板请
            <el-button
              type="text"
              @click="downloadTemplateFile('BatchCodeQueryImport')"
            >
              下载引入模板
            </el-button>
          </flex>
        </el-tab-pane>
      </el-tabs>
    </div>

    <flex v-if="uploadSuccess" inline align-items="center">
      上传成功，
      <el-button @click="toFmList" type="text">查看导入任务</el-button>
    </flex>
  </div>
</template>
<script>
  import { downloadTemplate } from '@/api/fm'
  import { download } from '@/utils/download'
  import FilterSelect from '@/components/FilterSelect'
  import { mapGetters } from 'vuex'

  export default {
    components: { FilterSelect },
    data() {
      return {
        fileList: [],
        materialList: [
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
          { label: '焊盘检验汇报单', value: '1012' }
        ],
        times: {
          arr: [{ startTimeInterval: [] }]
        },
        activeName: 'code',
        materialCode: '',
        identifier: '',
        fileName: '',
        uploadSuccess: false,
        startTimeInterval: []
      }
    },
    computed: {
      ...mapGetters({
        token: 'user/accessToken'
      }),
      uploadParamCode() {
        return {
          reportType: this.materialCode
        }
      },
      uploadParamRepaint() {
        let param = {
          importType: 0
        }
        return {
          identifier: 'codeSecondaryRepaintImport',
          param: JSON.stringify(param)
        }
      },
      uploadParamEdit() {
        return {
          startTimeInterval: this.startTimeInterval
        }
      },
      action() {
        if (this.activeName == 'code') {
          return 'fm-service/excel/code'
        } else if (this.activeName == 'data') {
          return 'fm-service/excel/date'
        } else {
          return 'fm-service/fm/createImportTask'
        }
      }
    },
    mounted() {},
    methods: {
      handleClick() {
        this.fileList = []
        this.fileName = ''
        this.uploadSuccess = false
      },
      handleSuccess(response, file) {
        if (response.success) {
          console.log('response', response)
          this.uploadSuccess = true
          this.$refs.uploadCode.clearFiles()
          this.$refs.uploadData.clearFiles()
          this.$refs.uploadRepaint.clearFiles()
          this.$refs.uploadEdit.clearFiles()
          this.$baseMessage('上传成功', 'success')
          this.fileList = []
          this.fileName = ''
        } else {
          this.uploadSuccess = false
          this.$baseMessage('导入失败 ' + response.message, 'error')
          file.status = 'ready'
        }
      },
      handleFileChange(file, fileList) {
        this.fileName = file.name
        if (fileList.length > 0) {
          this.fileList = [fileList[fileList.length - 1]]
        }
      },
      handleError(err) {
        this.$baseMessage('系统异常' + err, 'error')
      },
      handleBeforeUpload(file) {
        let isExcel =
          file.type === 'application/vnd.ms-excel' ||
          file.type ===
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        if (!isExcel) {
          this.$baseMessage('只能导入Excel文件', 'error')
          return false
        }
        let isLt100M = file.size / 1024 / 1024 < 100
        if (!isLt100M) {
          this.$baseMessage('不能超过100M', 'error')
          return false
        }
      },
      downloadTemplateFile(data) {
        let params = {
          identifier: data
        }

        downloadTemplate(params).then((res) => {
          let fileName = '模板文件.xlsx'
          download(res, fileName)
        })
      },
      changeTime() {
        let arr = []
        for (let i = 0; i < this.times.arr.length; i++) {
          if (this.times.arr[i].startTimeInterval.length > 0) {
            for (
              let j = 0;
              j < this.times.arr[i].startTimeInterval.length;
              j++
            ) {
              arr.push(this.times.arr[i].startTimeInterval[j])
            }
          }
        }
        this.startTimeInterval = arr
      },
      exportData(i) {
        let formMap = {
          1: 'uploadCode',
          2: 'uploadData',
          3: 'uploadRepaint',
          4: 'uploadEdit'
        }

        let refName = formMap[i]
        if (refName) {
          this.$refs[refName].submit()
        }
      },
      removeDomain(item) {
        let index = this.times.arr.indexOf(item)
        if (index !== -1) {
          this.times.arr.splice(index, 1)
        }
        this.changeTime()
      },
      addDomain() {
        this.times.arr.push({
          startTimeInterval: []
        })
      },
      toFmList() {
        this.$router.push({
          name: 'FmList'
        })
      }
    }
  }
</script>
