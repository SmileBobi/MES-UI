/**
 * @description 路由拦截状态管理，目前两种模式：all模式与intelligence模式，其中partialRoutes是菜单暂未使用
 */
import { asyncRoutes, constantRoutes } from '@/router'
import { getRouterList } from '@/api/router'
import { convertRouter, filterAsyncRoutes } from '@/utils/handleRoutes'
import { loginInterception } from '@/config'

let routes = []
if (!loginInterception) {
  routes = routes.concat(asyncRoutes).concat(constantRoutes)
}

const state = () => ({
  routes: routes,
  partialRoutes: [],
  currentRoute: {}
})
const getters = {
  routes: (state) => state.routes.filter((route) => !route.hidden),
  partialRoutes: (state) => state.partialRoutes
}
const mutations = {
  setRoutes(state, routes) {
    state.routes = constantRoutes.concat(routes)
  },
  setAllRoutes(state, routes) {
    state.routes = constantRoutes.concat(routes)
  },
  setPartialRoutes(state, routes) {
    state.partialRoutes = constantRoutes.concat(routes)
  },
  setCurrentRoute(state, currentRoute) {
    state.currentRoute = currentRoute
  }
}
const actions = {
  async setRoutes({ commit }, permissions) {
    const finallyAsyncRoutes = await filterAsyncRoutes(
      [...asyncRoutes],
      permissions
    )
    commit('setRoutes', finallyAsyncRoutes)
    return finallyAsyncRoutes
  },
  async setAllRoutes({ commit }) {
    let { data } = await getRouterList()
    data.push({ path: '*', redirect: '/404', hidden: true })
    let accessRoutes = convertRouter(data)
    commit('setAllRoutes', accessRoutes)
    return accessRoutes
  },
  setPartialRoutes({ commit }, accessRoutes) {
    commit('setPartialRoutes', accessRoutes)
    return accessRoutes
  },
  setCurrentRoute({ commit }, currentRoute) {
    commit('setCurrentRoute', currentRoute)
  },
  getCurrentRoute({ commit }) {
    return
  }
}
export default { state, getters, mutations, actions }
