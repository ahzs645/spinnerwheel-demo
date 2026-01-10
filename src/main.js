/**
 * Spinner Wheel Application Entry Point
 */

import Vue from 'vue'
import App from './App.vue'
import store from './store'

// Disable production tip
Vue.config.productionTip = false

// Create Vue instance
new Vue({
  store,
  render: (h) => h(App),
}).$mount('#app')
