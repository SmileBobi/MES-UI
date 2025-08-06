<template>
  <div>
    <curd-page
      :table-columns="tableColumns"
      :show-operation="false"
      :query-function="pageQuery"
      :query-form-config="queryFormConfig"
      :query-form-data="queryFormData"
      export-identifier="shipmentRetrospectExport"
      export-file-name="发货批量追溯"
      export-file-type="1"
    >
      <template #more-actions>
        <el-col :span="8" class="el_col_import">
          <review-upload
            identifier="customCodeImport"
            template-file-name="客户标签编码模板文件"
            @submitChange="submitChange"
            export-identifier="shippingCustomCodeFeignExport"
          >
            <el-button>客户标签编码导入</el-button>
          </review-upload>
        </el-col>
        <el-col :span="8" class="el_col_import">
          <review-upload
            identifier="customBatchCodeImport"
            template-file-name="客户批次号模板文件"
            @submitChange="submitChange"
            export-identifier="shippingCustomBatchCodeFeignExport"
          >
            <el-button>客户批次号导入</el-button>
          </review-upload>
        </el-col>
        <el-col :span="8" class="el_col_import">
          <review-upload
            identifier="factoryCodeImport"
            @submitChange="submitChange"
            template-file-name="厂内标签编码模板文件"
            export-identifier="shippingFactoryCodeExport"
          >
            <el-button>厂内标签编码导入</el-button>
          </review-upload>
        </el-col>
      </template>
    </curd-page>
  </div>
</template>

<script>
  import { pageQuery } from '@/api/delivery'

  export default {
    data() {
      return {
        pageQuery: pageQuery,
        queryFormData: {
          customCode: '',
          customBatchCode: '',
          factoryCode: ''
        },
        tableColumns: [
          { label: '客户', prop: 'customId' },
          { label: '厂内标签编码', prop: 'factoryCode', width: 180 },
          { label: '客户标签编码', prop: 'customCode', width: 180 },
          { label: '客户料号', prop: 'customMaterialCode' },
          { label: '客户批次号', prop: 'customBatchCode', width: 180 },
          { label: '扫描人', prop: 'scanUsername' },
          { label: '序列号', prop: 'materialProductionCode' },
          { label: '订单编码', prop: 'createTime' },
          { label: '报工单据类型', prop: 'reportType', width: 180 },
          { label: 'TCO DC', prop: 'resultDesc' },
          { label: '料号', prop: 'materialCode' },
          { label: '产线', prop: 'productionLineName' },
          { label: '报工设备编码', prop: 'equipmentName' },
          { label: '机种', prop: 'machineTypeId' },
          { label: '治具编码', prop: 'extraInfo' },
          { label: '是否尾箱', prop: 'isTrunk', enumType: 'BOX_NUMBER_STATUS' },
          { label: '结果', prop: 'result', enumType: 'OK_NG' },
          { label: '异常编码', prop: 'errorCode' },
          { label: '电阻值一下限', prop: 'lowerLimit1' },
          { label: '电阻值一上限', prop: 'upperLimit1' },
          { label: '电阻值一阻值', prop: 'resistance1' },
          { label: '电阻值二下限', prop: 'lowerLimit2' },
          { label: '电阻值二上限', prop: 'upperLimit2' },
          { label: '电阻值二阻值', prop: 'resistance2' },
          { label: '电阻值三下限', prop: 'lowerLimit3' },
          { label: '电阻值三上限', prop: 'upperLimit3' },
          { label: '电阻值三阻值', prop: 'resistance3' },
          { label: '电阻值四下限', prop: 'lowerLimit4' },
          { label: '电阻值四上限', prop: 'upperLimit4' },
          { label: '电阻值四阻值', prop: 'resistance4' },
          { label: '电阻值五下限', prop: 'lowerLimit5' },
          { label: '电阻值五上限', prop: 'upperLimit5' },
          { label: '电阻值五阻值', prop: 'resistance5' },
          { label: '电阻值六下限', prop: 'lowerLimit6' },
          { label: '电阻值六上限', prop: 'upperLimit6' },
          { label: '电阻值六阻值', prop: 'resistance6' },
          { label: '电阻值七下限', prop: 'lowerLimit7' },
          { label: '电阻值七上限', prop: 'upperLimit7' },
          { label: '电阻值七阻值', prop: 'resistance7' },
          { label: '电阻值八下限', prop: 'lowerLimit8' },
          { label: '电阻值八上限', prop: 'upperLimit8' },
          { label: '电阻值八阻值', prop: 'resistance8' },
          { label: '电阻值九下限', prop: 'lowerLimit9' },
          { label: '电阻值九上限', prop: 'upperLimit9' },
          { label: '电阻值九阻值', prop: 'resistance9' },
          { label: '报工时间', prop: 'operationTime' },
          { label: '报工人', prop: 'operationUsername' }
        ]
      }
    },
    computed: {
      queryFormConfig() {
        return [
          {
            itemType: 'input',
            prop: 'customCode',
            placeholder: '客户标签编码追溯'
          },
          {
            itemType: 'input',
            prop: 'customBatchCode',
            placeholder: '客户批次号追溯'
          },
          {
            itemType: 'input',
            prop: 'factoryCode',
            placeholder: '厂内标签编码追溯'
          }
        ]
      }
    },
    mounted() {},
    methods: {
      submitChange(data) {
        console.log(data)
      }
    }
  }
</script>

<style scoped>
  .el_col_import {
    margin-left: 10px;
  }
</style>
