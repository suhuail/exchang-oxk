/*
 * @Author: your name
 * @Date: 2022-03-07 22:18:28
 * @LastEditTime: 2022-03-23 22:18:35
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \www-pro\src\store.js
 */
import Vue from "vue";
import Vuex from "vuex"; //引入 vuex
// import store from './store' //注册store
import createPersistedState from "vuex-persistedstate";
import Axios from "@/api/currency/currency.js";
import exchange from "@/api/exchangerate/exchangerate.js";
Vue.use(Vuex); //使用 vuex

export default new Vuex.Store({
  state: {
    echartsData: {},
    token: "",
    username:'',
    cuntryCode: "1",
    lang: "简体中文",
    rate: "USD",
    currency: [],
    exchangeRateData:[],
    exchangerateValue: {}
  },
  plugins: [
    createPersistedState({
      storage: window.localStorage,
      reducer(val) {
        return {
          // 只储存state中的assessmentData
          token: val.token,
          lang: val.lang,
          rate: val.rate,
          currency:val.currency,
          username:val.username
        };
      },
    }),
  ],
  mutations: {
    SETEXCHANGEDATA(state,val){
      state.exchangeRateData = val;
    },
    SETRATE(state, val) {
      state.rate = val;
    },
    SETLANG(state, lang) {
      state.lang = lang;
    },
    SETCUNTRYCODE(state, val) {
      state.cuntryCode = val;
    },
    updateChartData(state, newData) {
      state.echartsData = newData;
    },
    SETTOKEN(state, val) {
      state.token = val;
    },
    SETUSERNAME(state, user) {
      state.username = user;
    },
    SETCURRENCY(state, currency) {
      state.currency = currency;
      Vue.set(state.currency, currency);
    },
    SETRATEVAL(state, val) {
      state.exchangerateValue = val;
    },

  },
  actions: {
    asyncToken(context, val) {
      context.commit("SETTOKEN", val);
    },
    asyncUser(context,val) {
      context.commit("SETUSERNAME",val);
    },
    setRate(context, val) {
      Axios.userSetRate({rateId: val.id}).then((data)=>{
        if(data.code=='0'){
          context.commit("SETRATE",val.val);
          context.dispatch('getExchangerateuserconfig')
        }
      })
    },
    async getExchangerateuserconfig(context, val){
      let data = await Axios.getExchangerateuserconfigInfo();
      if(data.code=='0'){
        console.log(data)
        context.commit('SETRATEVAL',data.data)
      }
    },
    async currencyDetail(context, val) {
      //  Axios.currencyDetails({market: ''}).then(res=>{
      //       if(res.code=='0'){
      //         context.commit('SETCURRENCY',res.data)
      //       }
      //     })
      let data = await Axios.currencyDetails({ market: "" });
      if(data.code=='0'){
        context.commit('SETCURRENCY',data.data)
      }
    },
    exchangerateData(context, val){
      exchange.getRealtime().then(res=>{
        if(res.code=='0'){
          context.commit('SETEXCHANGEDATA',res.data)
        }
      })
    }
    // increment(context, param) {
    //   context.commit('increment', context.state.count)//提交改变后的state.count值
    // },
  },
  getters: {
    existToken: (state) => {
      if (state.token) {
        return true;
      } else {
        return false;
      }
    },
  },
});
