<template>
  <div class="boxContent" :style="styles">
    <slot></slot>
  </div>
</template>

<script>
  export default {
    name: 'BoxContent',
    props: {
      backgroundColor: String,
      bodyStyles: Object
    },
    computed: {
      styles() {
        return {
          ...this.bodyStyles,
          'background-color': this.backgroundColor
        }
      }
    }
  }
</script>

<style scoped>
  .boxContent {
    padding: 15px;
    height: calc(100% - 30px);
    /*opacity: 0.38;*/
    border-radius: 8px;
  }
</style>
