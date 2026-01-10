/**
 * Vuex Store for Spinner Wheel Application
 */

import Vue from 'vue'
import Vuex from 'vuex'
import wheel from './modules/wheel'

Vue.use(Vuex)

export default new Vuex.Store({
  modules: {
    wheel,
  },
})

/**
 * Create a new store instance (for standalone usage)
 */
export function createStore() {
  return new Vuex.Store({
    modules: {
      wheel,
    },
  })
}
