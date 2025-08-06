<template>
  <div class='custom-container' :class='containerClasses'>
    <div class='custom-container__inner' :style='bodyStyle'>
      <slot></slot>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'CustomContainer',
    props: {
      fit: Boolean,
      border: Boolean,
      shadow: Boolean,
      bodyStyle: Object
    },
    computed: {
      containerClasses() {
        return {
          'is-fit': this.fit,
          'is-border': this.border,
          'is-shadow': this.shadow
        }
      }
    }
  }
</script>

<style scoped lang='scss'>
.custom-container {
  position: relative;
  overflow: initial;
  color: black;
  background-color: #F8F8F8;
  border-radius: $base-border-radius;
  .custom-container__inner {
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    height: 100%;
    padding: 1rem;
  }
}
.is-shadow {
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}
.is-border {
  border: 1px solid rgba(0, 0, 0, 0.09);
}

.is-fit {
  height: 100%
}
</style>
