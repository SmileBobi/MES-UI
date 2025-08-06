<template>
  <div class="common-container">
    <div v-show="labelPrintData.feedingCount!==feedingAllCount" class="info"><a class="infoMSg">有新的投料，可以设置新的投料日期</a></div>
    <custom-form ref="form"
                 :form-config="formConfig"
                 :model="labelPrintData"
                 :rules="labelPrintFormRules"
                 label-width="120px"
                 footer-align="center"
                 :submitText="false"
                 :reset-text="false"
                 :column="4"
    >
      <template #actions>
        <div class="parent">
          <div class="print">
            <el-button type="info" style="float: right;margin-top: 0.5px;" @click.once="reset"
                       v-show="labelPrintData.feedingCount!==feedingAllCount">设置新的投料日期
            </el-button>
            <printer style="float: right;margin-top: 0.5px;margin-right: 10px;" :print-type="printType" :print-data="printData"
                     @before-print="printBeforeToDo" :print-disable="printDisable"/>
          </div>
          <div class="cancel">
            <el-button v-show="isShow" style="float: left;margin-top: 0.5px;" @click="tolabelPrintList">取消</el-button>
          </div>
        </div>
      </template>
      <template #materialCode>
        <filter-select v-model="labelPrintData.materialCode"
                       :options="materialList"
                       :disabled="startReport"
                       option-label="code"
                       option-value="code"></filter-select>
        <el-checkbox class="fullInspection" v-model="checked" @change="checkChange">全检</el-checkbox>
      </template>
      <template #count>
        <el-input v-model="labelPrintData.count"/>
      </template>
      <template #lineType>
        <filter-select v-model="labelPrintData.lineType"
                       :options="lineList"
                       :disabled="startReport"
                       option-label="name"
                       option-value="name"></filter-select>
      </template>
      <template #classes>
        <el-select style="width: 100%" v-model="labelPrintData.classes" placeholder="请选择">
          <el-option
            v-for="item in classesOptions"
            :key="item.value"
            :text="item.text"
            :value="item.value">
          </el-option>
        </el-select>
      </template>
      <template #fullInspection>
        <el-input v-model="labelPrintData.fullInspection" :disabled="!fullInspectionRequired"/>
      </template>
      <template #visualInspection>
        <el-input v-model="labelPrintData.visualInspection" :disabled="!fullInspectionRequired"/>
      </template>
      <template #gng>
        <el-input v-model="labelPrintData.gng" :disabled="!fullInspectionRequired"/>
      </template>
      <template #feedingTime>
        <el-date-picker style="width: 100%" v-model="labelPrintData.feedingTime" :disabled="true"/>
      </template>
    </custom-form>
  </div>
</template>

<script>
import {
  add,
  batchNextBatchCode,
  edit,
  queryAllLine,
  detail,
  formatTimeToStr,
  feedingAllCount
} from "@/api/tcoRetrospect/labelPrint/labelPrint"
import Printer from '@/components/Printer'
import dayjs from "dayjs";
import {queryAll} from "@/api/material/material";
import FilterSelect from "@/components/FilterSelect";

const updateOperation = 'update'
const addOperation = 'add'
export default {
  name: "LabelPrintEdit",
  components: {Printer, FilterSelect},
  data() {
    return {
      materialList: [],
      lineList: [],
      classesOptions: [{
        value: '白班',
        text: '白班'
      }, {
        value: '夜班',
        text: '夜班'
      }],
      operation: 'add',
      startReport: false,
      checked: false,
      feedingAllCount: '',
      fullInspectionRequired: false,
      labelPrintFormRules: {
        materialCode: [{required: true, message: '请选择', trigger: 'change'}],
        count: [{required: true, message: '本箱数量必填'}],
        lineType: [{required: true, message: '线别必填', trigger: 'change'}],
        classes: [{required: true, message: '班次必填'}],
        fullInspection: [{required: this.fullInspectionRequired, message: '全检必填'}],
        visualInspection: [{required: this.fullInspectionRequired, message: '目检必填'}],
        gng: [{required: this.fullInspectionRequired, message: 'GNG必填'}],
      },
      labelPrintData: {
        "batchCode": "",
        "materialCode": "",
        "count": "",
        "lineType": "",
        "classes": "",
        "fullInspection": "",
        "visualInspection": "",
        "gng": "",
        "feedingTime": "",
        "feedingCount": "",
      },
      isShow: true,
      resetDisabled: ''
    }
  },
  computed: {
    formConfig() {
      return [
        {itemType: 'title', value: '新增TCO包装标签打印'},
        {itemType: 'select', prop: 'materialCode', label: '选择料号', hasSlot: true},
        {itemType: 'input', prop: 'count', label: '本箱数量', type: 'int'},
        {itemType: 'select', prop: 'lineType', label: '线别', hasSlot: true, type: 'String'},
        {itemType: 'select', prop: 'classes', label: '班次', hasSlot: true},
        {itemType: 'input', prop: 'fullInspection', label: '全检', hasSlot: true, type: 'String'},
        {itemType: 'input', prop: 'visualInspection', label: '目检', hasSlot: true, type: 'String'},
        {itemType: 'input', prop: 'gng', label: 'GNG', hasSlot: true, type: 'String'},
        {itemType: 'input', prop: 'feedingTime', label: '投料时间', hasSlot: true},
      ]
    },
    printDisable() {
      if (!this.labelPrintData) {
        return true
      }
      /*勾选了全选*/
      if (this.checked) {
        if (this.labelPrintData.materialCode && this.labelPrintData.count && this.labelPrintData.lineType
          && this.labelPrintData.classes && this.labelPrintData.fullInspection && this.labelPrintData.visualInspection
          && this.labelPrintData.gng) {
          return false
        }
      } else {
        if (this.labelPrintData.materialCode && this.labelPrintData.count && this.labelPrintData.lineType && this.labelPrintData.classes) {
          return false
        }
      }

      return true
    },
    printType() {
      if (this.checked) {
        return 'labelPrintCheckedType'
      } else {
        return 'labelPrintType'
      }
    },
    printData() {
      return {
        materialCode: this.labelPrintData.materialCode,
        count: this.labelPrintData.count,
        today: dayjs().format('YYYY-MM-DD'),
        lineType: this.labelPrintData.lineType,
        classes: this.labelPrintData.classes,
        fullInspection: this.labelPrintData.fullInspection,
        visualInspection: this.labelPrintData.visualInspection,
        gng: this.labelPrintData.gng,
        feedingTime: this.labelPrintData.feedingTime,
      }
    }
  },
  mounted() {
    this.operation = this.$route.query.operation
    if (!this.operation) {
      this.isShow = false;
    }
    // 初始化页面数据
    this.intiLabelPrintData()
    this.initMaterialList()
    this.initLineList()
  },
  methods: {
    intiLabelPrintData() {
      detail()
        .then(res => {
          if (res.data.feedingTime) {
            this.labelPrintData.feedingTime = res.data.feedingTime;
          } else {
            this.labelPrintData.feedingTime = formatTimeToStr(new Date(), "yyyy-MM-dd HH:mm:ss");
          }
          this.labelPrintData.feedingCount = res.data.feedingCount !== null ? res.data.feedingCount : 0
        }),
        feedingAllCount().then(res => {
          this.feedingAllCount = res.data;
        })
    },
    checkChange(value) {
      if (value) {
        this.fullInspectionRequired = true
        this.labelPrintFormRules.fullInspection[0].required = true
        this.labelPrintFormRules.visualInspection[0].required = true
        this.labelPrintFormRules.gng[0].required = true
      } else {
        this.labelPrintData.fullInspection = ''
        this.labelPrintData.visualInspection = ''
        this.labelPrintData.gng = ''
        this.fullInspectionRequired = false
        this.labelPrintFormRules.fullInspection[0].required = false
        this.labelPrintFormRules.visualInspection[0].required = false
        this.labelPrintFormRules.gng[0].required = false
      }
    },
    initMaterialList() {
      queryAll()
        .then(res => {
          this.materialList = res.data
        })
    },
    initLineList() {
      queryAllLine()
        .then(res => {
          this.lineList = res.data
        })
    },
    async printBeforeToDo(printDataList, printNum) {
      let params = {
        feedingTime: this.printData.feedingTime,
        printNum: printNum
      }
      await batchNextBatchCode(params)
        .then(res => {
          if (res.data) {
            this.labelPrintData.batchCode = res.data[0];
            this.labelPrintData.printNum = printNum;
            for (let i = 0; i < printNum; i++) {
              printDataList[i].batchCode = res.data[i];
            }
          }
        })
      console.log("this.labelPrintData",this.labelPrintData)
      this.save(this.labelPrintData);
      // 重新加载该页面
      this.$router.go(0)
    },
    save(labelPrintData) {
      // 处理参数
      let params = {
        materialCode: labelPrintData.materialCode,
        count: labelPrintData.count,
        batchCode: labelPrintData.batchCode,
        lineType: labelPrintData.lineType,
        classes: labelPrintData.classes,
        fullInspection: labelPrintData.fullInspection,
        visualInspection: labelPrintData.visualInspection,
        gng: labelPrintData.gng,
        feedingTime: labelPrintData.feedingTime,
        feedingCount: this.feedingAllCount,
        printNum:labelPrintData.printNum,
      }
      // 调用保存接口
      if (this.operation === addOperation) {
        return add(params)
      } else if (this.operation === updateOperation) {
        return edit(params)
      } else {
        return add(params)
      }
    },
    tolabelPrintList() {
      this.$router.push('labelPrint')
    },
    reset() {
      //后一天
      let odata = new Date(
        new Date(this.labelPrintData.feedingTime).getTime() + 24 * 60 * 60 * 1000
      ); //计算当前日期 +1
      this.labelPrintData.feedingTime = formatTimeToStr(odata, "yyyy-MM-dd hh:mm:ss"); //格式化日期并赋值
    }
  }
}
</script>

<style scoped>
.parent {
  background: white;
  width: 100%;
  height: 50px;
  display: flex;
  flex-flow: row wrap;
  align-content: flex-start;
}

.reset {
  float: right;
}

.print {
  box-sizing: border-box;
  background-color: white;
  flex: 0 0 33%;
  height: 50px;
  border: 1px solid white;
}

.cancel {
  box-sizing: border-box;
  background-color: white;
  border: 1px solid white;
  flex: 0 0 33%;
  height: 50px;
  margin-left: 10px;
}

.fullInspection {
  margin-top: 20px;
}

.info{
  background: red;
  height: 115px;
  text-align: center;
}

.infoMSg{
  font-size: 98px;
  color: white;
  cursor: default;
}
</style>
