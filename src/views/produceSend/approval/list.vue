<!--  工厂管理 -->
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
      :add-form-slots="addFormSlots"
      :edit-form-slots="updateFormSlots"
      @operationChange="operationChange"
      :del-function="delRow"
    >
      <template v-slot:userId="scope">
        <filter-select
          v-model="addFormData.userId"
          v-if="operation === 'add'"
          :options="userList"
          option-label="label"
          option-value="value"
        ></filter-select>
        <filter-select
          v-model="scope.form.userId"
          :options="userList"
          v-if="operation === 'update'"
          option-label="label"
          option-value="value"
        ></filter-select>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery, add, edit, del } from '@/api/approval'
  import { getUserList } from '@/api/user'
  import FilterSelect from '@/components/FilterSelect'
  export default {
    name: 'Factory',
    components: { FilterSelect },
    data() {
      return {
        pageQueryFunction: pageQuery,
        addFunction: add,
        editFunction: edit,
        userList: [],
        operation: '',
        queryFormData: {
          phone: '',
          nickname: '',
          department: '',
          createNickname: '',
          createTimeInterval: []
        },
        queryFormConfig: [
          {
            itemType: 'input',
            prop: 'phone',
            placeholder: '手机号'
          },
          { itemType: 'input', prop: 'nickname', placeholder: '姓名' },
          {
            itemType: 'select',
            prop: 'department',
            placeholder: '所属部门',
            enum: 'DEPARTMENT'
          },
          { itemType: 'input', prop: 'createNickname', placeholder: '创建人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            startPlaceholder: '创建开始时间',
            endPlaceholder: '创建结束时间'
          }
        ],
        tableColumns: [
          { label: '手机号', prop: 'phone' },
          { label: '姓名', prop: 'nickname' },
          { label: '所属部门', prop: 'department', enumType: 'DEPARTMENT' },
          { label: '创建时间', prop: 'createTime' },
          { label: '创建人', prop: 'createUserName' }
        ],
        addFormSlots: [
          {
            slotName: 'userId',
            curdSlotName: 'userId'
          }
        ],
        updateFormSlots: [
          {
            slotName: 'userId',
            curdSlotName: 'userId'
          }
        ],
        addFormData: {
          userId: '',
          department: ''
        },
        addFormRules: {
          userId: [
            {
              required: true,
              message: '用户',
              trigger: 'blur'
            }
          ],
          department: [
            {
              required: true,
              message: '所属部门',
              trigger: 'blur'
            }
          ]
        },
        updateFormRules: {
          userId: [
            {
              required: true,
              message: '用户',
              trigger: 'blur'
            }
          ],
          department: [
            {
              required: true,
              message: '所属部门',
              trigger: 'blur'
            }
          ]
        },
        selectedMaterial: [] //选中的数据
      }
    },
    computed: {
      addFormConfig() {
        return [
          {
            itemType: 'select',
            prop: 'userId',
            label: '用户',
            required: true,
            hasSlot: true
          },
          {
            itemType: 'select',
            prop: 'department',
            label: '所属部门',
            enum: 'DEPARTMENT'
          }
        ]
      },
      updateFormConfig() {
        return [
          {
            itemType: 'select',
            prop: 'userId',
            label: '用户',
            required: true,
            hasSlot: true
          },
          {
            itemType: 'select',
            prop: 'department',
            label: '所属部门',
            enum: 'DEPARTMENT'
          }
        ]
      }
    },
    created() {
      this.initUserList()
    },
    methods: {
      operationChange(operation) {
        this.operation = operation
        console.log('operation:', operation)
      },
      initUserList() {
        getUserList().then((res) => {
          this.userList = res.data.map((item) => {
            return {
              label: item.nickname + '(' + item.phone + ')',
              value: item.userId
            }
          })
        })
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
