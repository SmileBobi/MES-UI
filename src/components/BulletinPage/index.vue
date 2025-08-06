<!-- 看板容器 -->
<template>
  <div class="reportPageBg">
    <div class="reportPage" ref="reportPageRef">
      <slot></slot>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'ReportPage',
    data() {
      return {
        scale: {
          width: '1',
          height: '1'
        },
        baseWidth: 1920,
        baseHeight: 1080,
        drawTiming: undefined
      }
    },
    computed: {
      baseProportion() {
        return parseFloat((this.baseWidth / this.baseHeight).toFixed(5))
      }
    },
    mounted() {
      this.calcRate()
      window.addEventListener('resize', this.resize)
    },
    beforeDestroy() {
      window.removeEventListener('resize', this.resize)
    },
    methods: {
      calcRate() {
        const reportPageRef = this.$refs['reportPageRef']
        let currentRate = parseFloat(
          (window.innerWidth / window.innerHeight).toFixed(5)
        )
        if (currentRate > this.baseProportion) {
          // 更宽
          this.scale.width = (
            (window.innerHeight * this.baseProportion) /
            this.baseWidth
          ).toFixed(5)
          this.scale.height = (window.innerHeight / this.baseHeight).toFixed(5)
          reportPageRef.style.transform = `scale(${this.scale.width}, ${this.scale.height}) translate(-50%, -50%)`
        } else {
          // 更高
          this.scale.height = (
            window.innerWidth /
            this.baseProportion /
            this.baseHeight
          ).toFixed(5)
          this.scale.width = (window.innerWidth / this.baseWidth).toFixed(5)
          reportPageRef.style.transform = `scale(${this.scale.width}, ${this.scale.height}) translate(-50%, -50%)`
        }
      },
      resize() {
        clearTimeout(this.drawTiming)
        this.drawTiming = setTimeout(() => {
          this.calcRate()
        }, 200)
      }
    }
  }
</script>

<style scoped lang="scss">
  .reportPageBg {
    width: 100%;
    height: 100%;
    background: url('~@/assets/bulletin/back.png') 100%;
    //background: radial-gradient(circle, #122358 0%, #080F27 100%);

    .reportPage {
      width: 1920px;
      height: 1080px;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      transform-origin: left top;
      overflow: hidden;
      color: $report-font-color;
      font-size: $report-font-size;
      font-weight: bold;
    }
  }
</style>
