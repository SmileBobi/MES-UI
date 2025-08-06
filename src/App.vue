<template>
  <div id="app">
    <!-- <router-view /> -->
    <keep-alive>
      <router-view v-if="$route.meta.keepAlive"></router-view>
    </keep-alive>
    <router-view v-if="!$route.meta.keepAlive"></router-view>
  </div>
</template>

<script>
  export default {
    name: 'App',
    created() {
      window.addEventListener('keyup', this.aaa())
    },
    methods: {
      aaa() {}
    }
  }
</script>

<style></style>
