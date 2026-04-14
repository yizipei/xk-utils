import Vant from 'vant';
import Vue from 'vue';
import 'vant/lib/index.css';

import VantApp from './VantApp.vue';

Vue.use(Vant);

new Vue({
  render: (h) => h(VantApp)
}).$mount('#app');
