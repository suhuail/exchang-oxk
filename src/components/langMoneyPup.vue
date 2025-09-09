<!--  语言汇率弹窗-->
<template>
  <div v-if="isShow">
    <div class="css-xplkkx">
      <div class="css-14doc9z">
        <div class="css-xhj0x8" @click="isShowClick">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            class="css-1iztezc"
          >
            <path
              d="M6.697 4.575L4.575 6.697 9.88 12l-5.304 5.303 2.122 2.122L12 14.12l5.303 5.304 2.122-2.122L14.12 12l5.304-5.303-2.122-2.122L12 9.88 6.697 4.575z"
              fill="currentColor"
            ></path>
          </svg>
        </div>
        <div class="css-1r3gvce">
          <!-- css-t94xhh -->
          <div
            v-for="(val, index) in funcQue"
            :key="index"
            :class="[active == index ? 'css-t94xhh' : 'css-ibfrnl']"
            @click="tabIndex(index)"
          >
            {{ val }}
          </div>
        </div>
        <div class="css-1tzfn88">
          <div class="css-cbzd9" v-if="active == 0">
            <div data-bn-type="text" class="css-1p8zxym">{{$t('message.user.qingxuanzeyuyanhediqu')}}</div>
            <div class="css-q2wk8b">
              <button
                data-active="true"
                id="fiatlngdialog_ba-languageRegion-zh-CN"
                :class="[
                  actives == index ? 'rest_css-1szzq31' : '',
                  'css-1szzq3l',
                ]"
                style="width: 125px;"
                v-for="(lang, index) in langArr"
                :key="index"
                @click="changeBtn(index, lang)"
              >
                <div data-bn-type="text" class="css-1hv3jiv">{{ lang }}</div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  class="css-j1zueq"
                >
                  <use xlink:href="#checkmark-f"></use>
                </svg>
              </button>
            </div>
          </div>
          <div class="css-fyzeir" v-else-if="active == 1">
            <div data-bn-type="text" class="css-1p8zxym">{{$t('message.user.qingxuanzehuilv')}}</div>
            <div class="css-q2wk8b">
              <button
                data-active="true"
                id="fiatlngdialog_ba-Currency-CNY"
                class="css-1szzq3l"
                v-for="(val, index) in exchangeRateData"
                :class="[
                  moneyIndex == index ? 'rest_css-1szzq31' : '',
                  'css-1szzq3l',
                ]"
                @click="chooseRate(index, val)"
                :key="index"
              >
                <div data-bn-type="text" class="css-1hv3jiv">
                  {{ val.currency }}-{{ val.currency_symbol }}
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { strFirstBit } from "@/common/common.js";
import API from "@/api/exchangerate/exchangerate.js";
import { mapState, mapGetters } from "vuex";
export default {
  name: "langMoney",
  data() {
    return {
      isShow: false,
      funcQue: [this.$t('message.user.yuyanhediqu'), this.$t('message.user.guilv')],
      langArr: ["简体中文", "English",'繁体中文'],
      active: 0,
      actives: 0,
      moneyIndex: 0,
    };
  },
  computed: {
    ...mapGetters(['existToken']),
    ...mapState({
      exchangeRateData: (state) => state.exchangeRateData,
    }),
  },
  methods: {
    isShowClick(type) {
      if (type == "lang") {
        this.active = 0;
        this.actives = this.langArr.indexOf(this.$store.state.lang);
      } else if (type == "exchange") {
        this.active = 1;
        this.moneyIndex = strFirstBit(this.exchangeRateData).indexOf(
          this.$store.state.rate
        );
      }
      this.isShow = !this.isShow;
    },
    tabIndex(index) {
      this.active = index;
    },
    changeBtn(index, lang) {
      if(lang == '简体中文'){
        localStorage.setItem("localLan", 'zh-CN');
      }
      if(lang === 'English'){
        localStorage.setItem("localLan", 'en');
      }
      if (lang === '繁体中文'){
        localStorage.setItem("localLan", 'cht');
      }
      this.actives = index;
      this.$store.commit("SETLANG", lang);
      this.isShowClick();
      location.reload()
    },
    chooseRate(index, rate) {
      this.$GloExchangeRate=rate
      this.moneyIndex = index;
      let obj = {
        val: rate.currency,
        id: rate.id
      }
      this.$store.dispatch("setRate", obj);

      this.isShowClick("exchange");
    },
  },
};
</script>
<style scoped>
@import url("../assets/login/langMoney.css");
</style>
