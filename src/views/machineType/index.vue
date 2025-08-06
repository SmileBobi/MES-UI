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
      :checkbox="true"
      @onSelect="checkboxSelect"
      :update-btn-is-clickable="updateIsClick"
    >
      <template #more-actions>
        <batch-handler
          :batch-handle-fun="batchHandleFun"
          :selected-data="selected"
          :is-delete="true"
          :is-review="true"
          identifying="machineTypeId"
          @curdQuery="curdQuery"
        ></batch-handler>
      </template>
    </curd-page>
  </div>
</template>

<script>
import {pageQuery, add, edit, del, batchHandle} from "@/api/machineType"
import {allWorkshop} from "@/api/workshop"

export default {
  name: "Workshop",
  data() {
    return {
      selected: [],
      workshopList: [],
      pageQueryFunction: pageQuery,
      addFunction: add,
      editFunction: edit,
      batchHandleFun: batchHandle,
      queryFormData: {
        machineTypeId: '',
        name: '',
        status: null,
        workshopId: '',
        createTimeInterval: [],
        createUser: ''
      },
      tableColumns: [
        {label: '单据编号', prop: 'machineTypeId'},
        {label: '机种名称', prop: 'name'},
        {label: '所属车间', prop: 'workshopName'},
        {label: '单据状态', prop: 'statusDesc'},
        {label: '创建时间', prop: 'createTime'},
        {label: '创建人', prop: 'createUserName'},
        {label: '修改人', prop: 'updateUserName'},
      ],
      addFormData: {
        name: '',
        workshopId: '',
        status: 1,
        remark: ''
      },
      addFormRules: {
        name: [
          {required: true, message: '机种名称不能为空', trigger: 'blur'},
          {max: 50, message: '机种名称长度不能超过50位', trigger: 'blur'}
        ],
        workshopId: [
          {required: true, message: '所属车间不能为空', trigger: 'blur'},
        ],
        status: [
          {required: true, message: '单据状态不能为空', trigger: 'blur'},
        ],
      },
      updateFormRules: {
        machineTypeId: {required: true, message: '机种编号不能为空', trigger: 'blur'},
        name: [
          {required: true, message: '机种名称不能为空', trigger: 'blur'},
          {max: 50, message: '机种名称长度不能超过50位', trigger: 'blur'}
        ],
        workshopId: [
          {required: true, message: '所属车间不能为空', trigger: 'blur'},
        ],
        status: [
          {required: true, message: '单据状态不能为空', trigger: 'blur'},
        ],
      },
    }
  },
  computed: {
    addFormConfig() {
      return [
        {itemType: 'input', prop: 'name', label: '机种名称'},
        {itemType: 'select', prop: 'workshopId', label: '所属车间', options: this.workshopList},
        {itemType: 'select', prop: 'status', label: '单据状态', enum: 'REVIEW_STATUS', disabled: true},
        {itemType: 'input', prop: 'remark', label: '备注'},
      ]
    },
    updateFormConfig() {
      return [
        {itemType: 'input', prop: 'machineTypeId', label: '机种编号', disabled: true},
        {itemType: 'input', prop: 'name', label: '机种名称'},
        {itemType: 'select', prop: 'workshopId', label: '所属车间', options: this.workshopList},
        {itemType: 'select', prop: 'status', label: '单据状态', enum: 'REVIEW_STATUS', disabled: true},
        {itemType: 'input', prop: 'remark', label: '备注'},
      ]
    },
    detailsFormConfig() {
      return [
        {itemType: 'input', prop: 'machineTypeId', label: '机种编号', disabled: true},
        {itemType: 'input', prop: 'name', label: '机种名称'},
        {itemType: 'select', prop: 'workshopId', label: '所属车间', options: this.workshopList},
        {itemType: 'select', prop: 'status', label: '单据状态', enum: 'REVIEW_STATUS', disabled: true},
        {itemType: 'input', prop: 'remark', label: '备注'},
      ]
    },
    queryFormConfig() {
      return [
        {itemType: 'input', prop: 'machineTypeId', placeholder: '单据编号'},
        {itemType: 'input', prop: 'name', placeholder: '机种名称'},
        {itemType: 'select', prop: 'status', placeholder: '单据状态', enum: 'REVIEW_STATUS'},
        {
          itemType: 'select',
          prop: 'workshopId',
          options: this.workshopList,
          placeholder: '车间'
        },
        {
          itemType: 'datePicker',
          prop: 'createTimeInterval',
          type: 'datetimerange',
          valueFormat: 'yyyy-MM-dd HH:mm:ss',
        },
        // {itemType: 'input', prop: 'createUser', placeholder: '创建人'},
      ]
    },
  },
  mounted() {
    this.initSelect();
  },
  methods: {
    updateIsClick: function (val) {
      let element = this.$enum.getEnumList('REVIEW_STATUS');
      return element && element[0].value === val.status;
    },
    curdQuery() {
      this.$refs.pageRef.query();
    },
    checkboxSelect(data) {
      this.selected = data
    },
    delRow(data) {
      let param = {
        'machineTypeId': data.machineTypeId
      }
      return del(param)
    },
    initSelect() {
      allWorkshop().then(data => {
        this.workshopList = data.data.map(item => {
          return {
            label: item.name,
            value: item.workshopId
          }
        })
      })
    }
  }
}
</script>

<style scoped>

</style>
