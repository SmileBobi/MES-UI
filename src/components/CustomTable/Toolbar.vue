<template>
  <div class='custom-table-toolbar'>
    <div class='custom-table-toolbar__title'>
      <slot name='title'>{{ title }}</slot>
    </div>
    <div class='custom-table_toolbar__actions'>
      <slot name='actions'></slot>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'Toolbar',
    props: {
      title: String,
      size: String,
    },
    computed: {
      classes() {
        return {
          [`custom-table-toolbar--${this.size}`]: !!this.size,
        }
      },
    },
  }
</script>

<style scoped lang='scss'>
  .custom-table-toolbar {
    position: relative;
    height: 40px;
    margin-bottom: 12px;
    line-height: 40px;

    .custom-table-toolbar__title {
      padding: 0;
      font-size: $base-font-size-default;
    }

    .custom-table_toolbar__actions {
      position: absolute;
      top: 0;
      right: 0;
      line-height: 1;
      display: inline-flex;
    }

    .custom-table-toolbar--medium {
      height: 36px;
      line-height: 36px;
    }

    .custom-table-toolbar--small {
      height: 32px;
      line-height: 32px;
    }

    .custom-table-toolbar--mini {
      height: 28px;
      line-height: 28px;
    }

  }
</style>
