<template>
  <div>
    <lever-dialog-vue
      :current_lever_rate.sync="current_lever_rate"
      ref="leverDialog"
      :symbol="pageData.symbol"
      :lever_rate="lever_rate"
    />
    <div class="place-order-inner-common" style="width: 1043px">
      <div class="po-setting-box">
        <div class="order-settings-box auto">
          <div class="top">
            <span class=""
              ><div
                class="okui-popup okui-popover okui-popover-sm"
                style="width: 100%"
              >
                <span class="has-tooltip">{{
                  $t("message.home.quancang")
                }}</span>
              </div></span
            >
          </div>
        </div>
        <div class="order-settings-box">
          <div class="top" @click="openLeverDialog">
            <span class=""> {{ current_lever_rate }}</span
            ><i class="icon iconfont icon-Mul_triangle lever-icon"></i>
          </div>
        </div>
      </div>
      <div class="okui-tabs panes-tab-box">
        <div
          class="okui-tabs-pane-list okui-tabs-pane-list-xs okui-tabs-pane-list-green okui-tabs-pane-list-segmented"
        >
          <div class="okui-tabs-pane-list-wrapper segmented-special-style">
            <div class="okui-tabs-pane-list-nav">
              <div class="okui-tabs-pane-list-nav-icon icon-left icon-hide">
                <i class="icon iconfont icon-Chevrons2 icon-left-inner"></i>
              </div>
              <div class="okui-tabs-pane-list-nav-icon icon-right icon-hide">
                <i class="icon iconfont icon-Chevrons2"></i>
              </div>
            </div>
            <div
              class="okui-tabs-pane-list-container okui-tabs-pane-list-average"
            >
              <div class="okui-tabs-pane-list-flex">
                <div
                  class="okui-tabs-pane okui-tabs-pane-xs okui-tabs-pane-green okui-tabs-pane-segmented okui-tabs-pane-segmented-active"
                >
                  {{ $t("message.home.kaicang") }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="okui-tabs order-type-tabs-box" style="height: auto">
        <div
          class="okui-tabs-pane-list okui-tabs-pane-list-sm okui-tabs-pane-list-grey okui-tabs-pane-list-underline order-type-tabs-header"
        >
          <div
            class="okui-tabs-pane-list-wrapper underline-special-style okui-tabs-pane-list-overflow"
          >
            <div class="okui-tabs-pane-list-nav">
              <div class="okui-tabs-pane-list-nav-icon icon-left icon-hide">
                <i class="icon iconfont icon-Chevrons2 icon-left-inner"></i>
              </div>
              <div class="okui-tabs-pane-list-nav-icon icon-right icon-hide">
                <i class="icon iconfont icon-Chevrons2"></i>
              </div>
            </div>
            <div
              class="okui-tabs-pane-list-container okui-tabs-pane-list-overflow"
            >
              <div class="okui-tabs-pane-list-flex">
                <div
                  :class="[
                    'okui-tabs-pane',
                    'okui-tabs-pane-sm',
                    'okui-tabs-pane-grey',
                    'okui-tabs-pane-underline',
                    'okui-tabs-pane-no-padding',
                    tabActive == index ? 'okui-tabs-pane-underline-active' : '',
                  ]"
                  style="margin-right: 16px"
                  v-for="(item, index) in orderArr"
                  @click="checkedTAb(item, index)"
                  :key="index"
                >
                  {{ item.title }}
                </div>
                <div
                  class="okui-tabs-pane okui-tabs-pane-sm okui-tabs-pane-grey okui-tabs-pane-underline okui-tabs-pane-no-padding"
                  style="margin-right: 16px"
                >
                  <div class="okui-select text-select order-type-more">
                    <div class="okui-select-value-box"></div>
                    <div class="okui-popup select-popup-reference"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="okui-tabs-pane-list-slot">
            <div class="helper-icon">
              <div
                class="okui-popup okui-popover okui-popover-sm order-type-helper-popover"
              >
                <div class="question-icon-wrapper">
                  <i class="icon iconfont icon-Mul_inf"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="place-order-form-box">
        <div class="common-form-box" id="leftPoForm" style="margin-right: 16px">
          <div class="place-order-input-box">
            <div class="input-label-box">
              {{ $t("message.home.jiage") }} (USD)
            </div>
            <div class="input-item-input">
              <div
                class="okui-input input-sm input-item-number-input input-has-value"
              >
                <div class="okui-input-box no-padding-right">
                  <input
                    inputmode="decimal"
                    max="Infinity"
                    step="0.1"
                    placeholder=""
                    name="price"
                    autocomplete="off"
                    min="0"
                    type="text"
                    class="okui-input-input"
                    v-model.number.trim="buyPrice"
                    style="transition: font-size 100ms ease 0s"
                    :disabled="checkType == 'opponent' ? true : false"
                  />
                </div>
              </div>
              <button
                v-if="checkType == 'opponent'"
                class="toggle-button-box input-item-toggle-btn"
                tabindex="-1"
                type="button"
              >
                <div class="okui-popup okui-popover okui-popover-sm">
                  <span class="has-tooltip inner-text">{{
                    $t("message.home.duishoujia")
                  }}</span>
                </div>
              </button>
            </div>
          </div>
          <div class="place-order-input-box">
            <div class="input-label-box">
              {{ $t("message.home.zhangshu") }} ({{
                pageData.symbol | filterLoginStatu
              }})
            </div>
            <div class="input-item-input">
              <div class="okui-input input-sm input-item-number-input">
                <div class="okui-input-box">
                  <input
                    inputmode="decimal"
                    max="Infinity"
                    step="0.0001"
                    name="size"
                    placeholder=""
                    autocomplete="off"
                    min="0"
                    type="text"
                    class="okui-input-input"
                    autocapitalize="off"
                    autocorrect="off"
                    v-model.number.trim="buyAmount"
                    style="transition: font-size 100ms ease 0s"
                  />

                  <!-- <div class="okui-input-suffix"></div> -->
                </div>
              </div>
            </div>
            <div class="okui-slider okui-slider-sm input-item-slider">
              <div class="okui-slider-content">
                <div class="okui-slider-clickable">
                  <vue-slider
                    @change="sellValueChange"
                    class="mainBox"
                    :marks="marks"
                    v-model="sellValue"
                    width="480px"
                    :hide-label="true"
                    tooltip="hover"
                    :tooltip-formatter="'{value}%'"
                    :railStyle="{ background: '#404040', height: '2px' }"
                    :processStyle="{ background: '#266BFF', height: '2px' }"
                  >
                    <template v-slot:step="{ active }">
                      <div :class="['custom-step', { active }]"></div>
                    </template>
                  </vue-slider>
                </div>
              </div>
            </div>
          </div>
          <div class="place-order-form-splitter">
            <div class="index-module__availableBox--_6RuJ">
              <div
                class="index-module__availableRow--cFPI9"
                data-testid="max-asset"
              >
                <div class="index-module__availableItem--k0ONJ">
                  <div>
                    <span class="index-module__text--CkXXN"
                      >{{ $t("message.home.keduokai") }}:</span
                    ><span class="index-module__value--c_ufQ">{{
                      filterInvalidMetch(sessionObj.volume)
                    }}</span>
                  </div>
                </div>
                <i
                  class="icon iconfont icon-Mul_transfer index-module__transferIcon--YqAMp"
                ></i>
              </div>
              <div
                class="index-module__availableRow--cFPI9"
                data-testid="max-trade"
              >
                <div>
                  <span class="index-module__text--CkXXN"
                    >{{ $t("message.home.heyuejine") }}:</span
                  ><span class="index-module__value--c_ufQ">{{
                    SellcompuContractAmount
                  }}</span>
                </div>
              </div>
              <div
                class="index-module__availableRow--cFPI9"
                data-testid="max-trade"
              >
                <div>
                  <span class="index-module__text--CkXXN"
                    >{{ $t("message.home.baozhengjin") }}:</span
                  ><span class="index-module__value--c_ufQ">{{
                    buyAmount ? sessionObj.amount * buyAmount:0
                  }}</span>
                </div>
              </div>
              <div
                class="index-module__availableRow--cFPI9"
                data-testid="max-trade"
              >
                <div>
                  <span class="index-module__text--CkXXN"
                    >{{ $t("message.home.jiancangshouxufei") }}:</span
                  ><span class="index-module__value--c_ufQ">{{
                    SellcompuHandAmount
                  }}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="submit-btn-box-container">
            <div class="submit-btn-box">
              <button
                side="buy"
                type="button"
                class="okui-btn btn-sm btn-fill-green submit-btn long"
                @click="buyAndSell('buy')"
              >
                <span class="btn-content">{{
                  existToken
                    ? $t("message.home.kaiduo")
                    : $t("message.home.dengluhoujiaoyi")
                }}</span>
              </button>
            </div>
          </div>
        </div>
        <div class="common-form-box" id="rightPoForm" style="margin-left: 16px">
          <div class="place-order-input-box">
            <div class="input-label-box">
              {{ $t("message.home.jiage") }} (USD)
            </div>
            <div class="input-item-input">
              <div
                class="okui-input input-sm input-item-number-input input-has-value"
              >
                <div class="okui-input-box no-padding-right">
                  <input
                    inputmode="decimal"
                    max="Infinity"
                    step="0.1"
                    placeholder=""
                    name="price"
                    autocomplete="off"
                    min="0"
                    type="text"
                    class="okui-input-input"
                    autocapitalize="off"
                    autocorrect="off"
                    v-model.number.trim="sellPrice"
                    :disabled="checkType == 'opponent' ? true : false"
                    style="transition: font-size 100ms ease 0s"
                  />
                </div>
              </div>
              <button
                class="toggle-button-box input-item-toggle-btn"
                tabindex="-1"
                type="button"
                v-if="checkType == 'opponent'"
              >
                <div class="okui-popup okui-popover okui-popover-sm">
                  <span class="has-tooltip inner-text">{{
                    $t("message.home.duishoujia")
                  }}</span>
                </div>
              </button>
            </div>
          </div>
          <div class="place-order-input-box">
            <div class="input-label-box">
              {{ $t("message.home.zhangshu") }} ({{
                pageData.symbol | filterLoginStatu
              }})
            </div>
            <div class="input-item-input">
              <div class="okui-input input-sm input-item-number-input">
                <div class="okui-input-box">
                  <input
                    inputmode="decimal"
                    max="Infinity"
                    step="0.0001"
                    name="size"
                    placeholder=""
                    autocomplete="off"
                    min="0"
                    type="text"
                    class="okui-input-input"
                    autocapitalize="off"
                    autocorrect="off"
                    v-model.number.trim="sellAmount"
                    style="transition: font-size 100ms ease 0s"
                  />
                  <!-- <div class="okui-input-suffix"></div> -->
                </div>
              </div>
            </div>
          </div>
          <div class="okui-slider okui-slider-sm input-item-slider">
            <div class="okui-slider-content">
              <div class="okui-slider-clickable">
                <vue-slider
                  @change="buyValueChange"
                  class="mainBox"
                  :marks="marks"
                  v-model="buyValue"
                  width="480px"
                  :hide-label="true"
                  tooltip="hover"
                  :tooltip-formatter="'{value}%'"
                  :railStyle="{ background: '#404040', height: '2px' }"
                  :processStyle="{ background: '#266BFF', height: '2px' }"
                >
                  <template v-slot:step="{ active }">
                    <div :class="['custom-step', { active }]"></div>
                  </template>
                </vue-slider>
              </div>
            </div>
          </div>
          <div class="place-order-form-splitter">
            <div class="index-module__availableBox--_6RuJ">
              <div
                class="index-module__availableRow--cFPI9"
                data-testid="max-asset"
              >
                <div class="index-module__availableItem--k0ONJ">
                  <div>
                    <span class="index-module__text--CkXXN"
                      >{{ $t("message.home.kekaikong") }}:</span
                    ><span class="index-module__value--c_ufQ">{{
                      filterInvalidMetch(sessionObj.volume)
                    }}</span>
                  </div>
                </div>
                <i
                  class="icon iconfont icon-Mul_transfer index-module__transferIcon--YqAMp"
                ></i>
              </div>
              <div
                class="index-module__availableRow--cFPI9"
                data-testid="max-trade"
              >
                <div>
                  <span class="index-module__text--CkXXN"
                    >{{ $t("message.home.heyuejine") }}:</span
                  ><span class="index-module__value--c_ufQ">{{
                    compuContractAmount
                  }}</span>
                </div>
              </div>
              <div
                class="index-module__availableRow--cFPI9"
                data-testid="max-trade"
              >
                <div>
                  <span class="index-module__text--CkXXN"
                    >{{ $t("message.home.baozhengjin") }}:</span
                  ><span class="index-module__value--c_ufQ">{{
  sellAmount ? sessionObj.amount * sellAmount : 0
                  }}</span>
                </div>
              </div>
              <div
                class="index-module__availableRow--cFPI9"
                data-testid="max-trade"
              >
                <div>
                  <span class="index-module__text--CkXXN"
                    >{{ $t("message.home.jiancangshouxufei") }}:</span
                  ><span class="index-module__value--c_ufQ">{{
                    compuHandAmount
                  }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="submit-btn-box-container">
            <div class="submit-btn-box">
              <button
                side="sell"
                type="button"
                class="okui-btn btn-sm btn-fill-red submit-btn short"
                @click="buyAndSell('sell')"
              >
                <span class="btn-content">{{
                  existToken
                    ? $t("message.home.kaikong")
                    : $t("message.home.dengluhoujiaoyi")
                }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { mapGetters } from "vuex";
import Axios from "@/api/perpetualContract/perpetualContract.js";
import leverDialogVue from "./leverDialog.vue";
import { EventBus } from "@/event-bus";
const math = require("mathjs");
export default {
  name: "perpeContract",
  props: {
    pageData: {
      type: Object,
      default: function () {
        return {};
      },
    },
    clickData: {
      type: String,
    },
  },
  data() {
    return {
      buyValue: 0,
      sellValue: 0,
      marks: (val) => val % 25 === 0,
      checkType: "opponent",
      tabActive: 1,
      buyAmount: undefined,
      sellAmount: undefined,
      session_token: "",
      sessionObj: {},
      orderArr: [
        { title: this.$t("message.home.xianjiaweituo"), type: "limit" },
        { title: this.$t("message.home.shijiaweituo"), type: "opponent" },
      ],
      buyPrice: undefined,
      sellPrice: undefined,
      lever_rate: [],
      current_lever_rate: undefined,
    };
  },
  components: {
    leverDialogVue,
  },
  computed: {
    ...mapGetters(["existToken"]),
    // eslint-disable-next-line vue/return-in-computed-property
    compuContractAmount: function () {
      if (
        this.sellAmount != undefined &&
        this.lever_rate != undefined
      ) {
        if (this.lever_rate.length > 0) {
          return (
            this.sessionObj.amount *
            this.sellAmount *
            parseInt(
              this.current_lever_rate.substr(
                0,
                this.current_lever_rate.length - 1
              )
            )
          );
        }else if(this.lever_rate.length ==0){
           return (
            this.sessionObj.amount *
            this.sellAmount *1
          )
        }
      } else {
        return "0";
      }
    },
    // eslint-disable-next-line vue/return-in-computed-property
    SellcompuContractAmount: function () {
      if (
        this.buyAmount != undefined &&
        this.lever_rate.length!= undefined &&
        this.sessionObj.amount
      ) {
        if (this.lever_rate.length > 0) {
          return (
            this.sessionObj.amount *
            this.buyAmount *
            parseInt(
              this.current_lever_rate.substr(
                0,
                this.current_lever_rate.length - 1
              )
            )
          );
        } else if (this.lever_rate.length == 0) {
          return this.sessionObj.amount * this.buyAmount * 1;
        }
      } else {
        return "0";
      }
    },

    // eslint-disable-next-line vue/return-in-computed-property
    compuHandAmount: function () {
      if (this.sellAmount) {
        let lever_rate = this.lever_rate.length > 0
          ? parseFloat(
            this.current_lever_rate.substr(
              0,
              this.current_lever_rate.length - 1
            )
          ).toFixed(2)
          : 1
        return lever_rate * this.sellAmount * this.sessionObj.fee;
      } else {
        return "0";
      }
    },
    SellcompuHandAmount() {
      if (this.buyAmount) {
        let lever_rate = this.lever_rate.length > 0
          ? parseFloat(
            this.current_lever_rate.substr(
              0,
              this.current_lever_rate.length - 1
            )
          ).toFixed(2)
          : 1
        return lever_rate * this.buyAmount * this.sessionObj.fee;
      } else {
        return "0";
      }
    },
  },
  watch: {
    current_lever_rate(val) {
      console.log("valcurrent_lever_rate", val);
    },
    clickData(val) {
      if (this.checkType == "limit") {
        this.buyPrice = val;
        this.sellPrice = val;
      }
    },
    "$route.params.id"(val) {
      this.initContractparams();
    },

    pageData(val) {
      this.pageData = val;
      if (this.checkType == "opponent") {
        this.buyPrice = val.close;
        this.sellPrice = val.close;
      }
    },
  },
  filters: {
    filterLoginStatu(val) {
      if (typeof val == "string") {
        return val.toUpperCase();
      }
    },
  },
  methods: {
    filterInvalidMetch(val) {
      if (!val) {
        return "-- USDT";
      } else {
        return parseInt(val / 1);
        // else{
        //   return 0
        // }
      }
    },
    buyValueChange(val) {
      var data;
      if (this.sessionObj.volume) {
        if (val == 0) {
          this.sellAmount = undefined;
        } else {
          if (this.lever_rate.length > 0) {
            data = math.format(
              (this.sessionObj.volume * val) /
                100 /
                this.current_lever_rate.substr(
                  0,
                  this.current_lever_rate.length - 1
                ),
              2
            );
          } else if (this.lever_rate.length == 0) {
            data = math.format((this.sessionObj.volume * val) / 100 / 1);
          }

          this.sellAmount = parseInt(data);
        }
      }
    },
    sellValueChange(val) {
      var data;
      if (this.sessionObj.volume) {
        if (val == 0) {
          this.buyAmount = undefined;
        } else {
          if (this.lever_rate.length > 0) {
            data = math.format(
              (this.sessionObj.volume * val) /
                100 /
                this.current_lever_rate.substr(
                  0,
                  this.current_lever_rate.length - 1
                ),
              2
            );
          } else {
            data = math.format((this.sessionObj.volume * val) / 100 / 1);
          }

          this.buyAmount = parseInt(data);
        }
      }
    },
    checkedTAb(val, index) {
      this.tabActive = index;
      this.checkType = val.type;
    },
    buyAndSell(type) {
      if (!this.existToken) {
        this.$router.push("/login");
      } else {
        Axios.contractApplyOrderOpen({
          symbol: this.pageData.symbol,
          session_token: this.session_token,
          direction: type,
          amount: type == "buy" ? this.buyAmount : this.sellAmount,
          price_type: this.checkType,
          price: type == "buy" ? this.buyPrice : this.sellPrice,
          lever_rate:
            this.lever_rate.length > 0
              ? parseFloat(
                  this.current_lever_rate.substr(
                    0,
                    this.current_lever_rate.length - 1
                  )
                ).toFixed(2)
              : 1,
        }).then((res) => {
          if (res.code == "0") {
            this.$message({
              message:
                this.$t("message.home.gongxini") +
                `，${
                  type == "buy"
                    ? this.$t("message.home.kaiduo")
                    : this.$t("message.home.kaikong")
                }` +
                this.$t("message.home.xiadanchenggong"),
              type: "success",
            });
            EventBus.$emit("PerpeContractVue", true);
          } else {
          }
          if (type == "buy") {
            this.buyAmount = undefined;
            this.buyPrice = undefined;
            this.buyValue = 0;
          } else if (type == "sell") {
            this.sellAmount = undefined;
            this.sellPrice = undefined;
            this.sellValue = 0;
          }

          this.initContractparams();
        });
      }
    },
    initContractparams() {
      Axios.contractApplyOrder({ symbol: this.$route.params.id }).then(
        (res) => {
          if (res.code == "0") {
            this.sessionObj = res.data;
            this.session_token = res.data.session_token;
            this.lever_rate = res.data.lever.map((val) => {
              return val.lever_rate.toFixed(2) + "X";
            });

            this.current_lever_rate = this.lever_rate[0];
            if(this.lever_rate.length==0){
              this.current_lever_rate='1.00X'
            }else if(this.lever_rate.length>0&&!this.lever_rate.includes('1.00X')){
             this.lever_rate=['1.00X',...this.lever_rate]
                this.current_lever_rate = this.lever_rate[0];
            }
          }
        }
      );
    },
    openLeverDialog() {
      this.$refs.leverDialog.open();
    },
  },
  mounted() {
    this.initContractparams();
    this.input = this.pageData.close;
  },
};
</script>
<style scoped>
/* #404040 */
.mainBox >>> .vue-slider-dot-tooltip-inner {
  background: #404040 !important;
  color: #fafafa !important;
}
.mainBox >>> .vue-slider-mark {
  width: 8px;
  height: 8px !important;
}
.mainBox >>> .custom-step {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #121212;
  border: solid 1px #404040;
}
.custom-step.active {
  box-shadow: 0 0 0 3px #3498db;
  background-color: #3498db;
}
@import url("../../../assets/\ perpeContract..css");
</style>
