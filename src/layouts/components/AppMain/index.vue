<template>
  <div v-if="routerView" class="app-main-container">
    <transition mode="out-in" name="fade-transform">
      <keep-alive :include="cachedRoutes" :max="keepAliveMaxNum">
        <router-view :key="key" class="app-main-height" />
      </keep-alive>
    </transition>
  </div>
</template>

<script>
  import { mapActions, mapGetters } from 'vuex'
  import {  keepAliveMaxNum, title } from '@/config'

  export default {
    name: 'AppMain',
    data() {
      return {
        show: false,
        fullYear: new Date().getFullYear(),
        title,
        keepAliveMaxNum,
        routerView: true,
      }
    },
    computed: {
      ...mapGetters({
        routes: 'routes/routes',
        device: 'settings/device',
      }),
      cachedRoutes() {
        const cachedRoutesArr = []
        this.routes.forEach((item) => {
          if (item.children) {
            item.children.forEach(childItem => {
              if (childItem.meta && childItem.meta.keepAlive) {
                cachedRoutesArr.push(childItem.name)
              }
            })
          }
        })
        return cachedRoutesArr
      },
      key() {
        return this.$route.path
      },
    },
    watch: {
      $route: {
        handler(route) {
          if ('mobile' === this.device) this.foldSideBar()
        },
        immediate: true,
      },
    },
    created() {
      //重载所有路由
      this.$baseEventBus.$on('reload-router-view', () => {
        this.routerView = false
        this.$nextTick(() => {
          this.routerView = true
        })
      })
    },
    mounted() {},
    methods: {
      ...mapActions({
        foldSideBar: 'settings/foldSideBar',
      }),
    },
  }
</script>

<style lang="scss" scoped>
  .app-main-container {
    position: relative;
    //width: 100%;
    overflow: hidden;
    padding: $base-padding;
    .keel {
      margin: $base-padding;
    }
    .app-main-height {
      //padding: $base-padding;
      min-height: $base-app-main-height;
    }
  }
</style>
