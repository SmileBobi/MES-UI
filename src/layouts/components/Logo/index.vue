<template>
  <div :class="'logo-container-vertical'">
    <router-link to="/">
      <!-- 这里是logo变更的位置 -->
      <span
        class="title"
        :title="title"
      >
        {{ title }}
      </span>
    </router-link>
  </div>
</template>
<script>
import {mapGetters} from 'vuex'

export default {
  name: 'Logo',
  data() {
    return {
      title: this.$baseTitle,
    }
  },
  computed: {
    ...mapGetters({
      logo: 'settings/logo'
    }),
  },
}
</script>
<style lang="scss" scoped>
@mixin container {
  position: relative;
  width: $base-left-menu-width;
  min-width: $base-left-menu-width-min;
  height: $base-top-bar-height;
  overflow: hidden;
  line-height: $base-top-bar-height;
  background: $base-menu-background;
}

@mixin logo {
  display: inline-block;
  width: 28px;
  height: 28px;
  margin-right: 3px;
  color: $base-title-color;
  vertical-align: middle;
}

@mixin title {
  display: inline-block;
  overflow: hidden;
  font-size: 30px;
  line-height: 42px;
  color: $base-title-color;
  text-overflow: ellipsis;
  letter-spacing: 2px;
  white-space: nowrap;
  vertical-align: middle;
}

.logo-container-horizontal {
  @include container;

  background-color: $base-nav-background-color;

  .logo {
    @include logo;
  }

  .title {
    @include title;
  }
}

.logo-container-vertical {
  @include container;

  position: fixed;
  left: 0;
  height: $base-logo-height;
  line-height: $base-logo-height;
  text-align: center;
  background-color: $base-nav-background-color;

  .logo {
    @include logo;
  }

  .title {
    @include title;

    max-width: calc(#{$base-left-menu-width} - 60px);
  }
}
</style>
