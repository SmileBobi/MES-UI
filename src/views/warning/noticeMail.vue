<template>
  <div>
    <curd-page
      ref="curdPage"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      :query-function="queryFunction"
      :table-columns="tableColumns"
      :add-form-config="addFormConfig"
      :add-form-data="addFormData"
      :add-form-rules="addFormRules"
      :add-function="addFunction"
      :update-form-config="updateFormConfig"
      :update-form-rules="updateFormRules"
      :update-function="editFunction"
      :del-function="delRow"
      curdFormLabelWidth="120px"
    ></curd-page>
  </div>
</template>

<script>
  import { pageQuery, add, edit, del } from '@/api/warning/noticeMail'

  export default {
    name: 'LaserYieldWarning',
    data() {
      return {
        equipmentList: [],
        queryFunction: pageQuery,
        editFunction: edit,
        addFunction: add,
        queryFormData: {
          emailUser: '',
          email: '',
          type: '',
          createUser: '',
          createTimeInterval: []
        },
        tableColumns: [
          { label: '被通知人姓名', prop: 'emailUser' },
          { label: '邮箱', prop: 'email' },
          {
            label: '通知类别',
            prop: 'type',
            enumType: 'MAIL_STATUS'
          },
          {
            label: '创建人',
            prop: 'createUser'
          },
          { label: '创建时间', prop: 'createTime' }
        ],
        addFormData: {
          email: '',
          emailUser: ''
        },
        addFormRules: {
          emailUser: [
            { required: true, message: '被通知人姓名', trigger: 'blur' }
          ],
          email: [
            { required: true, message: '邮箱', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value)) {
                  callback(new Error('请输入正确的邮箱'))
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ],
          type: [{ required: true, message: '通知类别', trigger: 'blur' }]
        },
        updateFormRules: {
          emailUser: [
            { required: true, message: '被通知人姓名', trigger: 'blur' }
          ],
          email: [
            { required: true, message: '邮箱', trigger: 'blur' },
            {
              validator: (rule, value, callback) => {
                let numReg = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/
                let numRe = new RegExp(numReg)
                if (!numRe.test(value)) {
                  callback(new Error('请输入正确的邮箱'))
                } else {
                  callback()
                }
              },
              trigger: 'blur'
            }
          ],
          type: [{ required: true, message: '通知类别', trigger: 'blur' }]
        }
      }
    },
    computed: {
      queryFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'emailUser',
            placeholder: '被通知人姓名'
          },
          { itemType: 'input', prop: 'email', placeholder: '邮箱' },
          {
            itemType: 'select',
            prop: 'type',
            placeholder: '通知类别',
            enum: 'MAIL_STATUS'
          },
          { itemType: 'input', prop: 'createUser', placeholder: '创建人' },
          {
            itemType: 'datePicker',
            prop: 'createTimeInterval',
            type: 'datetimerange',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          }
        ]
      },
      addFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'emailUser',
            label: '被通知人姓名'
          },
          {
            itemType: 'input',
            prop: 'email',
            label: '邮箱'
          },
          {
            itemType: 'select',
            prop: 'type',
            label: '通知类别',
            enum: 'MAIL_STATUS'
          }
        ]
      },
      updateFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'emailUser',
            label: '被通知人姓名'
          },
          {
            itemType: 'input',
            prop: 'email',
            label: '邮箱'
          },
          {
            itemType: 'select',
            prop: 'type',
            label: '通知类别',
            enum: 'MAIL_STATUS'
          }
        ]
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
