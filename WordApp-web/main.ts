import App from './App.vue'

// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
Vue.config.productionTip = false
const appOptions = App as typeof App & { mpType?: string }
appOptions.mpType = 'app'
const app = new Vue({
  ...(appOptions as Record<string, unknown>)
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp, type App as VueApp } from 'vue'
export function createApp() {
  const app: VueApp = createSSRApp(App)
  return {
    app
  }
}
// #endif
