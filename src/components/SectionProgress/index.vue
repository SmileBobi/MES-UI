<template>
  <div class='process-content'>
    <!--外部进度条-->
    <div>
      <div style="float: left">
        <span v-for='(item, index) in sectionProgressData'
              :style="{ color: item.bgColor }"
              :key="'sec-left-content' + index"> {{ index === 0 ? item.num : '/ ' + item.num }} </span>
      </div>
      <div style="float: right">{{ usageNum }}/{{ total }}</div>
    </div>
    <div class='pb-container'>
      <!--分段数据-->
      <div v-for='(item, index) in sectionProgressData'
           :key='item + "sec" + index'
           class='section-bg'
           :style='calcStyle(item, index)'></div>
    </div>
  </div>
</template>

<script>
import {filter} from "lodash/collection";

export default {
  name: 'SectionProgress',
  props: {
    data: {type: Array},
    usageNum: {type: Number},
    total: {type: Number}
  },
  computed: {
    sectionProgressData() {
      let list = this.data
      list = filter(list, (item) => item.num > 0)
      return list
    },
  },
  methods: {
    calcStyle(item, index) {
      let width = 0
      for (let i = 0; i <= index; i++) {
        width += this.sectionProgressData[i].num
      }
      width = width / this.total * 100
      return {
        background: item.bgColor,
        width: width + '%',
        'z-index': this.total - index
      };
    }
  }
}
</script>

<style scoped>
.process-content {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 25px;
}

.pb-container {
  position: relative;
  display: inline-flex;
  width: 100%;
  height: 100%;
  vertical-align: middle;
  background-color: #EFEFEF;
  border-radius: 100px;
}

/*.progress-text {*/
/*  !*display: inline-block;*!*/
/*  width: 100%;*/
/*  margin-right: 5px;*/
/*  margin-left: 5px;*/
/*  font-size: 1em;*/
/*  !*color: #808695;*!*/
/*  text-align: right;*/
/*  vertical-align: middle;*/
/*}*/

.section-bg {
  height: 100%;
  text-align: right;
  border-radius: 100px;
  transition: all .2s linear;
  position: absolute;
  top: 0;
  min-width: 4px;
}
</style>

