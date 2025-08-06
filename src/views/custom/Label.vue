<template>
  <div>
    <curd-page :query-form-config="queryFormConfig"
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
               :del-function="delRow"
               curd-form-label-width="100px"
               dialog-width="600px"
               :add-form-slots="addEditFormSlots"
               :edit-form-slots="addEditFormSlots"
    >
      <template slot="slot-batch" slot-scope="scope">
        <div style="display: inline-flex; justify-content: space-between;width: calc(100% - 20px)">
          <el-input v-model="scope.form.batchPrefix" style="width: 30%" @input="batchChange(scope.form)"/>
          <span>+</span>
          <span>{{ batchData }}</span>
          <span>+</span>
          <el-input v-model="scope.form.batchSuffix" style="width: 30%" @input="batchChange(scope.form)"/>
        </div>
      </template>

    </curd-page>
  </div>
</template>

<script>
import {pageQuery, add, edit, del} from '@/api/customLabel'
import dayjs from "dayjs";

export default {
  name: "CustomLabel",
  data() {
    return {
      pageQueryFunction: pageQuery,
      addFunction: add,
      editFunction: edit,
      queryFormData: {
        labelId: '',
        customId: '',
        labelType: '',
        createTimeInterval: []
      },
      queryFormConfig: [
        {itemType: 'input', prop: 'labelId', placeholder: '编号'},
        {itemType: 'select', prop: 'customId', placeholder: '客户', enum: 'CUSTOM'},
        {itemType: 'select', prop: 'labelType', placeholder: '类别', enum: 'CUSTOM_LABEL_TYPE'},
        {
          itemType: 'datePicker',
          prop: 'createTimeInterval',
          type: 'datetimerange',
          valueFormat: 'yyyy-MM-dd HH:mm:ss'
        }
      ],
      tableColumns: [
        {label: '编号', prop: 'labelId'},
        {label: '客户', prop: 'customId'},
        {label: '类别', prop: 'labelType', enumType: 'CUSTOM_LABEL_TYPE'},
        {label: '供应商名称', prop: 'supplierName'},
        {label: '批次', prop: 'batch'},
        {label: '供应商LOT', prop: 'supplierLot'},
        {label: '创建时间', prop: 'createTime'},
        {label: '创建人', prop: 'createUser'}
      ],
      addFormData: {
        customId: '',
        labelType: '',
        supplierName: '',
        batchPrefix: '',
        batchSuffix: '',
        batch: '',
        supplierLot: ''
      },
      addFormConfig: [
        {itemType: 'select', prop: 'customId', label: '客户', enum: 'CUSTOM'},
        {itemType: 'select', prop: 'labelType', label: '类别', enum: 'CUSTOM_LABEL_TYPE'},
        {itemType: 'input', prop: 'supplierName', label: '供应商名称'},
        {itemType: 'input', prop: 'batch', label: '规格', hasSlot: true},
        {itemType: 'input', prop: 'supplierLot', label: '供应商Lot'},
      ],
      addFormRules: {
        customId: [
          {required: true, message: '客户必填', trigger: 'blur'},
          {max: 32, message: '客户编码长度不能超过32位', trigger: 'blur'}
        ],
        labelType: [
          {required: true, message: '类别必选', trigger: 'blur'}
        ],
        supplierName: [
          {required: true, message: '供应商名称必填', trigger: 'blur'},
          {max: 32, message: '供应商名称长度不能超过32位', trigger: 'blur'}
        ],
        batch: [
          {required: true, message: '批次必填', trigger: 'blur'}
        ],
        supplierLot: [
          {required: true, message: '供应商Lot必填', trigger: 'blur'},
          {max: 32, message: '供应商Lot长度不能超过32位', trigger: 'blur'}
        ],
      },
      updateFormConfig: [
        {itemType: 'select', prop: 'customId', label: '客户', enum: 'CUSTOM'},
        {itemType: 'select', prop: 'labelType', label: '类别', enum: 'CUSTOM_LABEL_TYPE'},
        {itemType: 'input', prop: 'supplierName', label: '供应商名称'},
        {itemType: 'input', prop: 'batch', label: '规格', hasSlot: true},
        {itemType: 'input', prop: 'supplierLot', label: '供应商Lot'},
      ],
      updateFormRules: {
        customId: [
          {required: true, message: '客户必填', trigger: 'blur'},
          {max: 32, message: '客户编码长度不能超过32位', trigger: 'blur'}
        ],
        labelType: [
          {required: true, message: '类别必选', trigger: 'blur'}
        ],
        supplierName: [
          {required: true, message: '供应商名称必填', trigger: 'blur'},
          {max: 32, message: '供应商名称长度不能超过32位', trigger: 'blur'}
        ],
        batch: [
          {required: true, message: '批次必填', trigger: 'blur'}
        ],
        supplierLot: [
          {required: true, message: '供应商Lot必填', trigger: 'blur'},
          {max: 32, message: '供应商Lot长度不能超过32位', trigger: 'blur'}
        ],
      },
      addEditFormSlots: [
        {slotName: 'batch', curdSlotName: 'slot-batch'}
      ]
    }
  },
  computed: {
    batchData() {
      return dayjs().format('YYYY-MM-DD')
    }
  },
  methods: {
    delRow(data) {
      let param = {
        'labelId': data.labelId
      }
      return del(param)
    },
    batchChange(form) {
      if (!form.batchPrefix || !form.batchSuffix) {
        return
      }
      form.batch = form.batchPrefix + this.batchData + form.batchSuffix
    },
  }
}
</script>

<style scoped>

</style>
