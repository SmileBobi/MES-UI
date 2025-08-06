<template>
  <custom-float class="custom-header" :class="headerClasses">
    <div class="custom-header__content">
      <i :class="icon" class="custom-header__icon" />
      <slot name="title">{{ title }}</slot>
    </div>
    <custom-float-item
      v-if="$slots.handle"
      class="custom-header__handle"
      float="right"
    >
      <slot name="handle"></slot>
    </custom-float-item>
  </custom-float>
</template>

<script>
  export default {
    name: 'CustomHeader',
    props: {
      // 标题文字
      title: String,
      // 文字旁边的Icon样式
      icon: String,
      // 显示背景
      background: Boolean
    },
    computed: {
      headerClasses() {
        return [
          {
            'is-background': this.background
          }
        ]
      }
    }
  }
</script>

<style scoped lang="scss">
  $large: 3.5rem;
  // 默尺寸
  $default: 3rem;
  $medium: 2.5rem;
  $small: 2rem;
  $border-left-width: 0.3rem;
  $border-top-width: 0.2rem;
  $border-radius: 0.4rem;

  .is-background {
    background: rgba(0, 0, 0, 0.04);
  }

  .custom-header {
    position: relative;
    box-sizing: border-box;
    height: $default;
    font-size: $base-font-size-default;
    color: black;

    .custom-header__content {
      position: absolute;
      top: 50%;
      left: 0;
      box-sizing: border-box;
      padding: 0 1rem;
      line-height: 1.3em;
      transform: translateY(-50%);
    }

    .custom-header__icon {
      padding-right: 0.5rem;
    }

    .custom-header__handle {
      position: absolute;
      top: 50%;
      right: 0;
      padding-right: 1rem;
      line-height: 1.3em;
      color: $base-color-default;
      transform: translateY(-50%);
    }
  }
</style>
