import ElementUI from 'element-ui';
import Vue from 'vue';
import 'element-ui/lib/theme-chalk/index.css';

import ElementApp from './ElementApp.vue';

Vue.use(ElementUI);

new Vue({
  render: (h) => h(ElementApp)
}).$mount('#app');
