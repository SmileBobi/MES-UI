<template>
  <div class="common-container" ref="content">
    <div style="height: 200px;">
      <div class="plan_title">生产订单编号：{{ orderTitle }}</div>
      <flex :fit="false" inline align-items="center" style="background-color: #F7F7F7;padding:10px;margin-top: 15px;">
        <custom-description :column="4" size="medium" :data="orderInfo" :config="descriptionsConfig"/>
        <el-progress type="circle" :percentage="orderFinishPercentage"></el-progress>
      </flex>
    </div>
    <div style="height: 50px;">
      <flex align-items="center" justify="space-between">
        <div class="plan_title" style="width: 300px">工序进度</div>
        <flex align-items="center" justify="flex-end">
          <div>
            <flex align-items="center">
              <div style="background-color: #e4e4e4;" class="plan_flag"></div>
              <div>未接入系统工序</div>
            </flex>
          </div>
          <div>
            <flex align-items="center">
              <div style="background-color: #c0c4cc;" class="plan_flag"></div>
              <div>已接入系统工序</div>
            </flex>
          </div>
          <div>
            <flex align-items="center">
              <div style="background-color: #2cc642;" class="plan_flag"></div>
              <div>实时系统工序</div>
            </flex>
          </div>
        </flex>
      </flex>
    </div>
    <div :style="{height: containerHeight+'px',width: '100%'}" ref="container"></div>
  </div>
</template>

<script>
import {plan} from "@/api/productOrder"
import LogicFlow from "@logicflow/core";
import "@logicflow/core/dist/style/index.css";
import orderRectNode from '@/logicflow/node/userTask'

export default {
  name: "plan",
  data() {
    return {
      orderInfo: {},
      descriptionsConfig: [
        {prop: 'orderId', label: '父订单编号'},
        {prop: 'materialCode', label: '物料编号'},
        {prop: 'certificateTime', label: '凭证日期'},
        {prop: 'certificateTime', label: '订单导入时间'},
        {prop: 'processRouteName', label: '工艺路线名称'},
        {prop: 'plannedQuantity', label: '计划数量'},
        {prop: 'accomplishQuantity', label: '生产数量'},
      ],
      containerHeight: 500,
      containerWidth: 0,
    }
  },
  computed: {
    orderTitle: function () {
      return `${this.$route.params.orderId}`
    },
    orderFinishPercentage: function () {
      if (this.orderInfo === null || this.orderInfo.plans === undefined || this.orderInfo.plans.length < 1) {
        return 0
      }
      return this.percentage(this.orderInfo.accomplishQuantity, this.orderInfo.plannedQuantity)
    }
  },
  destroyed() {
    window.onresize = null;
  },
  mounted() {
    let _this = this;
    _this.getPlan()
    window.onresize = () => {
      return (() => {
        _this.setPageH()
        _this.init();
        _this.renderSvg();
      })()
    }
  },
  methods: {
    percentage(num, total) {
      if (num === null || total === null || num === 0 || total == 0) {
        return 0;
      }
      return (Math.round(num / total * 10000) / 100.00);
    },
    getPlan() {
      let _this = this;
      plan(this.$route.params.orderId).then(res => {
        if (res.data !== null) {
          _this.orderInfo = res.data
          _this.setPageH()
          _this.init();
          _this.renderSvg();
        }
      })
    },
    init() {
      this.lf = new LogicFlow({
        container: this.$refs.container,
        stopZoomGraph: true, // 禁止缩放
        stopScrollGraph: true, // 禁止鼠标滚动移动画布
        grid: false,
        isSilentMode: true
      });
      this.lf.register(orderRectNode)
    },
    renderSvg() {
      if (this.orderInfo !== null || this.orderInfo !== '{}') {
        this.nodeCoordinateHandel(this.orderInfo.plans)
        this.lf.render({
          nodes: this.nodes,
          edges: this.edges,
        });
      }

    },
    currentLineDisplayNumber() {
      let width = this.containerWidth;
      if (width > 1600) {
        return 8
      } else if (width > 1400) {
        return 7
      } else if (width > 1200) {
        return 6
      } else if (width > 1000) {
        return 5
      } else if (width > 800) {
        return 4
      } else if (width > 600) {
        return 3
      } else {
        return 2
      }
    },
    nodeCoordinateHandel(data) {
      let nodes = []
      let edges = []
      let numberFlag = 1
      let rowFlag = false
      let number = this.currentLineDisplayNumber()
      let x = 100
      let y = 0
      for (let i = 0; i < data.length; i++) {
        const currentId = i + 1
        if (numberFlag === 1) {
          y = y + 100
        } else {
          x = rowFlag ? x - 200 : x + 200
        }
        if (numberFlag === number) {
          numberFlag = 1
          rowFlag = !rowFlag
        } else {
          numberFlag = numberFlag + 1
        }
        let item = data[i]
        const node = {
          id: currentId,
          type: "orderRect",
          x: x,
          y: y,
          properties: {
            percent: this.percentage(item.okQuantity, this.orderInfo.plannedQuantity),
            workReport: item.workReport,
            procedureName: item.procedureName
          }
        }
        if (nodes.length > 0) {
          const sourceNode = nodes[nodes.length - 1]
          const edge = {
            sourceNodeId: sourceNode.id,
            targetNodeId: currentId,
            type: "polyline",
          }
          edges.push(edge)
        }
        nodes.push(node)
      }
      this.nodes = nodes
      this.edges = edges
    },
    setPageH() {
      let _this = this;
      _this.containerHeight = _this.$refs.content.offsetHeight - 290
      _this.containerWidth = _this.$refs.container.offsetWidth
    }
  }
}
</script>

<style scoped>
.plan_title {
  font-size: 28px;
  font-weight: bold;
}

.plan_flag {
  width: 30px;
  height: 30px;
  margin-right: 10px;
  margin-left: 10px;
}

>>> .el-descriptions__body {
  background-color: #F7F7F7;
}
</style>
