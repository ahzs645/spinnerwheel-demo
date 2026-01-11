/**
 * Vuex Store for Spinner Wheel Application
 */

import Vue from 'vue'
import Vuex from 'vuex'
import wheel from './modules/wheel'
import { createUrlSyncPlugin } from './plugins/urlSync'

Vue.use(Vuex)

// Create URL sync plugin for sharing wheels via URL
const urlSyncPlugin = createUrlSyncPlugin()

export default new Vuex.Store({
  modules: {
    wheel,
  },
  plugins: [urlSyncPlugin],
})

/**
 * Create a new store instance (for standalone usage)
 */
export function createStore() {
  return new Vuex.Store({
    modules: {
      wheel,
    },
    plugins: [createUrlSyncPlugin()],
  })
}
