<template>
  <custom-container class="statistics-card" v-bind="$attrs" :body-style="bodyStyle" shadow>
    <div class="statistics-card__header">
      <div class="statistics-card__title">
        <slot name="title">{{title}}</slot>
      </div>
      <div v-if="icon" class="statistics-card__icon">
        <slot name="icon">
          <i :class="icon" @click="handleActionClick"/>
        </slot>
      </div>
    </div>
    <div class="statistics-card__body">
      <slot></slot>
    </div>
    <div v-if="$slots.footer" class="statistics-card__footer">
      <slot name="footer"></slot>
    </div>
  </custom-container>
</template>

<script>
export default {
  name: "StatisticsCard",
  props: {
    title: {type: String},
    /**
     * 内边距
     */
    padding: {type: String, default: '10px 14px 3px'},
    /**
     * 右侧按钮
     */
    icon: {type: String}
  },
  computed: {
    bodyStyle() {
      return {
        padding: `${this.padding}`,
        ...(this.$attrs['body-style'] || {})
      }
    }
  },
  methods: {
    handleActionClick() {
      this.$emit('action')
    }
  }
}
</script>

<style scoped>
.statistics-card__header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  font-size: 16px;
}
</style>
