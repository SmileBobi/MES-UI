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
      :del-function="delRow"
    ></curd-page>
  </div>
</template>

<script>
  import { pageQuery, add, edit, del } from '@/api/overhaul'

  export default {
    name: 'Factory',
    data() {
      return {
        pageQueryFunction: pageQuery,
        addFunction: add,
        editFunction: edit,
        queryFormData: {
          personalNo: '',
          name: ''
        },
        queryFormConfig: [
          {
            itemType: 'input',
            prop: 'personalNo',
            placeholder: '检修人员编号'
          },
          { itemType: 'input', prop: 'name', placeholder: '检修人员名称' }
        ],
        tableColumns: [
          { label: '检修人员编号', prop: 'personalNo' },
          { label: '检修人员名称', prop: 'name' },
          { label: '类型', prop: 'personType', enumType: 'PERSON_TYPE' }
        ],
        addFormData: {
          personalNo: '',
          name: '',
          personType: ''
        },
        addFormConfig: [
          { itemType: 'input', prop: 'personalNo', label: '编号' },
          { itemType: 'input', prop: 'name', label: '名称' },
          {
            itemType: 'select',
            prop: 'personType',
            label: '类型',
            enum: 'PERSON_TYPE'
          }
        ],
        addFormRules: {
          personalNo: [
            {
              required: true,
              message: '编号不能为空',
              trigger: 'blur'
            }
          ],
          name: [
            {
              required: true,
              message: '姓名不能为空',
              trigger: 'blur'
            }
          ],
          personType: [
            {
              required: true,
              message: '类型不能为空',
              trigger: 'blur'
            }
          ]
        },
        updateFormConfig: [
          { itemType: 'input', prop: 'personalNo', label: '编号' },
          { itemType: 'input', prop: 'name', label: '名称' },
          {
            itemType: 'select',
            prop: 'personType',
            label: '类型',
            enum: 'PERSON_TYPE'
          }
        ],
        updateFormRules: {
          personalNo: [
            { required: true, message: '编号不能为空', trigger: 'blur' }
          ],
          name: [{ required: true, message: '姓名不能为空', trigger: 'blur' }],
          personType: [
            {
              required: true,
              message: '类型不能为空',
              trigger: 'blur'
            }
          ]
        },
        selectedMaterial: [] //选中的数据
      }
    },
    methods: {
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
