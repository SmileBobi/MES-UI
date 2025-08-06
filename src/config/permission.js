/**
 * @description 路由守卫，目前两种模式：all模式与intelligence模式
 */
import router from '@/router'
import store from '@/store'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import getPageTitle from '@/utils/pageTitle'
import Vue from 'vue'
import {
  authentication,
  loginInterception,
  progressBar,
  recordRoute,
  routesWhiteList
} from '@/config'

Vue.directive('permissions', {
  inserted: function (el, binding) {
    const value = binding.value
    const permissions = store.getters['user/permissions']
    if (value) {
      const hasPermission = permissions.some(
        (permission) => permission === value
      )
      if (!hasPermission) el.parentNode && el.parentNode.removeChild(el)
    }
  }
})

NProgress.configure({
  easing: 'ease',
  speed: 500,
  trickleSpeed: 200,
  showSpinner: false
})
router.beforeResolve(async (to, from, next) => {
  if (!loginInterception) {
    next()
    return
  }
  if (progressBar) NProgress.start()
  let hasToken = store.getters['user/accessToken']

  if (hasToken) {
    if (to.path === '/login') {
      next({ path: '/' })
      if (progressBar) NProgress.done()
    } else {
      const hasPermissions =
        store.getters['user/permissions'] &&
        store.getters['user/permissions'].length > 0
      if (hasPermissions) {
        if (!to.matched || to.matched.length === 0) {
          next({ path: '/401' })
          return
        }
        next()
      } else {
        try {
          let permissions = await store.dispatch('user/getUserInfo')

          let accessRoutes = []
          if (authentication === 'intelligence') {
            accessRoutes = await store.dispatch('routes/setRoutes', permissions)
          } else if (authentication === 'all') {
            accessRoutes = await store.dispatch('routes/setAllRoutes')
          }
          accessRoutes.forEach((item) => {
            router.addRoute(item)
          })
          next({ ...to, replace: true })
        } catch {
          await store.dispatch('user/resetAccessToken')
          if (progressBar) NProgress.done()
        }
      }
    }
  } else {
    if (routesWhiteList.indexOf(to.path) !== -1) {
      next()
    } else {
      if (recordRoute) {
        next(`/login?redirect=${to.path}`)
      } else {
        next('/login')
      }
      if (progressBar) NProgress.done()
    }
  }
  document.title = getPageTitle(to.meta.title)
})
router.afterEach(() => {
  if (progressBar) NProgress.done()
})

router.onError((error) => {
  const pattern = /Loading chunk (\d)+ failed/g
  const isChunkLoadFailed = error.message.match(pattern)
  if (isChunkLoadFailed) {
    window.location.reload()
  } else {
    console.error(error)
  }
})
