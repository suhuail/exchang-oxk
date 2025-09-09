/*
 * @Author: your name
 * @Date: 2022-03-03 21:23:53
 * @LastEditTime: 2022-03-25 22:17:44
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \www-pro\src\main.js
 */
import Vue from "vue";
import App from "./App.vue";
import QRCode from "qrcodejs2";
import axios from "axios";
import i18n from "./lang/i18n";
import VueSlider from "vue-slider-component";
import "vue-slider-component/theme/default.css";
Vue.component("VueSlider", VueSlider);
Vue.prototype.$axios = axios;
import { post, fetch, patch, put } from "./util/http";
Vue.prototype.$post = post;
Vue.prototype.$fetch = fetch;
Vue.prototype.$patch = patch;
Vue.prototype.$put = put;
Vue.prototype.$qrCode = QRCode;

import echarts from "echarts";
Vue.prototype.$echarts = echarts;

import ElementUI from "element-ui";
import "primeicons/primeicons.css";
import "element-ui/lib/theme-chalk/index.css";
import "./element-#FCD535/index.css";
import "./assets/css/public.css";
import "../src/assets/css/common.css";
import "@/assets/tailwind.css";
Vue.use(ElementUI);
import VueCountryIntl from "vue-country-intl";
import SlideVerify from "vue-monoplasty-slide-verify";

Vue.use(SlideVerify);
// import css
import "vue-country-intl/lib/vue-country-intl.css";
// Global registration component
Vue.component(VueCountryIntl.name, VueCountryIntl);
import router from "./router";
Vue.use(router);

import titleSmall from "./components/titleSmall.vue"; //引入组件
Vue.component("title-small", titleSmall); //注册组件

import FooterView from "./components/footerView.vue"; //引入组件
Vue.component("FooterView", FooterView); //注册组件

import listCoins from "./components/listCoins.vue"; //引入组件
Vue.component("listCoins", listCoins); //注册组件

import store from "./store";

////import {tools} from './util/tools'
//Vue.use(tools)

Vue.config.productionTip = false;
Vue.prototype.TITLE = process.env.VUE_APP_TITLE;

import * as socketApi from "./api/socket";
Vue.prototype.socketApi = socketApi;
Vue.prototype.$GloExchangeRate = "00000";

new Vue({
  render: (h) => h(App),
  router,
  i18n,
  store,
}).$mount("#app");

String.prototype.format = function (args) {
  if (arguments.length > 0) {
    var result = this;
    if (arguments.length == 1 && typeof args == "object") {
      for (var key in args) {
        var reg = new RegExp("({" + key + "})", "g");
        result = result.replace(reg, args[key]);
      }
    } else {
      for (var i = 0; i < arguments.length; i++) {
        if (arguments[i] == undefined) {
          return "";
        } else {
          var reg = new RegExp("({[" + i + "]})", "g");
          result = result.replace(reg, arguments[i]);
        }
      }
    }
    return result;
  } else {
    return this;
  }
};
