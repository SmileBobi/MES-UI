<template>
  <div>
    <curd-page
      ref="pageRef"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="pageQueryFunction"
      :table-columns="tableColumns"
      :del-function="delRow"
    >
      <template #more-actions>
        <el-row style="padding-left: 80px">
          <el-button @click="onOperation('add')">批量添加</el-button>
          <!-- <el-button @click="onOperation('del')">批量删除</el-button> -->
        </el-row>
      </template>
    </curd-page>
    <el-dialog
      title="试题类型"
      :visible.sync="typeDialogVisible"
      width="40%"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <custom-form
        label-width="100px"
        :form-config="typFormData"
        :rules="typRules"
        :model="typtData"
        :header="true"
        footer-align="center"
        :column="1"
      >
        <template v-slot:machineTypeName>
          <filter-select
            v-model="typtData.machineTypeName"
            :options="equipmentList"
            option-label="label"
            option-value="value"
            @change="machineTypeNameChange(typtData.machineTypeName)"
          ></filter-select>
        </template>
        <template #scopeId>
          <filter-select
            v-model="typtData.scopeId"
            :options="skillRangeList"
            option-label="scopeName"
            option-value="scopeId"
          ></filter-select>
        </template>

        <template #footer>
          <div></div>
        </template>
      </custom-form>
      <span slot="footer" class="dialog-footer">
        <exam-upload
          :type="typtData.questionType"
          :template-file-name="
            typtData.questionType == 2 ? '选择题模板' : '判断题模板'
          "
          :scopeId="typtData.scopeId"
          :machineTypeName="typtData.machineTypeName"
          @submitChange="submitChange"
          @close="close"
        >
          <el-button @click="typeClick()">确定</el-button>
        </exam-upload>
        <!-- <el-button >确定</el-button> -->
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import { pageQuery, del } from '@/api/skillExam/testPaper'
  import { listAllByMachineTypeName } from '@/api/skillExam/skillRange'
  import FilterSelect from '@/components/FilterSelect'
  import { listAvailable } from '@/api/machineType'
  export default {
    components: { FilterSelect },
    data() {
      return {
        pageQueryFunction: pageQuery,
        equipmentList: [],
        queryFormData: {
          questionType: '',
          machineTypeName: '',
          scopeName: '',
          createNickname: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          {
            itemType: 'select',
            prop: 'questionType',
            placeholder: '试题类别',
            enum: 'QUESTION_TYPE'
          },
          { itemType: 'input', prop: 'machineTypeName', placeholder: '机种' },
          { itemType: 'input', prop: 'scopeName', placeholder: '考察范围' },
          { itemType: 'input', prop: 'createNickname', placeholder: '上传人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '上传开始时间',
            endPlaceholder: '上传结束时间'
          }
        ],
        tableColumns: [
          {
            label: '试题类别',
            prop: 'questionType',
            enumType: 'QUESTION_TYPE'
          },
          { label: '机种', prop: 'machineTypeName' },
          { label: '考察范围', prop: 'scopeName' },
          { label: '试题内容', prop: 'questionContent' },
          { label: '上传人', prop: 'createUser' },
          { label: '上传时间', prop: 'createTime' }
        ],
        typeDialogVisible: false,
        typtData: {
          questionType: '',
          machineTypeName: '',
          scopeId: ''
        },
        skillRangeList: [],
        typRules: {
          questionType: [
            { required: true, message: '试题类别必填', trigger: 'blur' }
          ],
          machineTypeName: [
            { required: true, message: '机种必填', trigger: 'blur' }
          ],
          scopeId: [
            { required: true, message: '考察范围必填', trigger: 'blur' }
          ]
        }
      }
    },
    computed: {
      typFormData() {
        return [
          {
            label: '试题类别',
            itemType: 'select',
            prop: 'questionType',
            enum: 'QUESTION_TYPE'
          },
          {
            itemType: 'select',
            prop: 'machineTypeName',
            label: '机种',
            hasSlot: true
          },
          {
            label: '考察范围',
            itemType: 'input',
            prop: 'scopeId',
            hasSlot: true
          }
        ]
      }
    },
    mounted() {
      this.allEquipmentList()
    },
    methods: {
      machineTypeNameChange(machineTypeName) {
        this.typtData.scopeId = ''
        let data = {
          machineTypeName
        }
        listAllByMachineTypeName(data).then((res) => {
          this.skillRangeList = res.data
        })
      },
      allEquipmentList() {
        listAvailable().then((data) => {
          this.equipmentList = data.data.map((item) => {
            return {
              label: item.name,
              value: item.name
            }
          })
        })
      },
      onOperation() {
        this.typeDialogVisible = true
      },

      typeClick() {
        if (
          !this.typtData.scopeId ||
          !this.typtData.questionType ||
          !this.typtData.machineTypeName
        ) {
          return this.$message.error('请选择必填项')
        }
        this.typeDialogVisible = false
      },
      submitChange() {
        this.$refs.pageRef.query(this.queryFormData)
      },
      close() {
        this.typtData = { questionType: '', scopeId: '', machineTypeName: '' }
      },
      delRow(data) {
        let param = {
          id: data.id
        }
        return del(param)
      }
    }
  }
</script>

<style scoped></style>
