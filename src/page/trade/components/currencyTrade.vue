<template>
  <!-- 币币交易开仓页面 -->
  <div>
    <div class="place-order-inner-common" style="width: 1043px">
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
                  :class="
                    type == 'limit' ? 'okui-tabs-pane-underline-active' : ''
                  "
                  class="okui-tabs-pane okui-tabs-pane-sm okui-tabs-pane-grey okui-tabs-pane-underline okui-tabs-pane-no-padding"
                  style="margin-right: 16px"
                  @click="entrustBtn('limit')"
                >
                  {{$t('message.home.xian')}}
                </div>
                <div
                  :class="
                    type == 'opponent' ? 'okui-tabs-pane-underline-active' : ''
                  "
                  class="okui-tabs-pane okui-tabs-pane-sm okui-tabs-pane-grey okui-tabs-pane-underline okui-tabs-pane-no-padding"
                  style="margin-right: 16px"
                  @click="entrustBtn('opponent')"
                >
                  {{$t('message.home.shijiaweituo')}}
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
            <div class="input-label-box">{{$t('message.home.mairujia')}}(USDT)</div>
            <div class="input-item-input">
              <div
                class="okui-input input-sm input-item-number-input input-has-value"
              >
                <div class="okui-input-box no-padding-right">
                  <input
                    v-model="buyPrice"
                    inputmode="decimal"
                    max="Infinity"
                    step="0.1"
                    :placeholder="$t('message.home.qingshurujiage')"
                    name="price"
                    autocomplete="off"
                    min="0"
                    type="text"
                    class="okui-input-input"
                    autocapitalize="off"
                    autocorrect="off"
                    value=""
                    :disabled="type == 'opponent' ? true : false"
                    style="transition: font-size 100ms ease 0s"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="place-order-input-box">
            <div class="input-label-box">{{$t('message.home.mairushuliang')}} (USDT)</div>
            <div class="input-item-input">
              <div class="okui-input input-sm input-item-number-input">
                <div class="okui-input-box">
                  <input v-model="buyNum"  @input="changeBuyNum"  @blur="blurBuyNum"
                    inputmode="decimal"
                    max="Infinity"
                    step="0.01"
                    name="total"
                    autocomplete="off"
                    min="0"
                    :placeholder="$t('message.home.qingshurushuliang')"
                    type="text"
                    class="okui-input-input"
                    autocapitalize="off"
                    autocorrect="off"
                    value=""
                    style="transition: font-size 100ms ease 0s"
                  />
                  <div class="okui-input-suffix"></div>
                </div>
              </div>
            </div>

          <div class="block" style="margin-top:20px;">
            <el-slider @change="changeBuyValue"
              v-model="sliderValue"
              :step="10" show-stops>
            </el-slider>
          </div>       
            <!-- <div class="okui-slider okui-slider-sm input-item-slider">
              <div class="okui-slider-content">
                <div class="okui-slider-clickable">
                  <div class="okui-slider-track">
                    <div class="okui-slider-mark" style="width: 0%"></div>
                    <div>
                      <div
                        class="okui-slider-mark-node okui-slider-mark-node-active"
                        style="left: 0%"
                      >
                        <div class="okui-slider-mark-node-text">0</div>
                      </div>
                      <div class="okui-slider-mark-node" style="left: 25%">
                        <div class="okui-slider-mark-node-text"></div>
                      </div>
                      <div class="okui-slider-mark-node" style="left: 50%">
                        <div class="okui-slider-mark-node-text"></div>
                      </div>
                      <div class="okui-slider-mark-node" style="left: 75%">
                        <div class="okui-slider-mark-node-text"></div>
                      </div>
                      <div class="okui-slider-mark-node" style="left: 100%">
                        <div class="okui-slider-mark-node-text">100%</div>
                      </div>
                    </div>
                    <div class="okui-slider-handler" style="left: 0%">
                      <div class="okui-popup okui-tooltip okui-tooltip-neutral">
                        <div class="okui-slider-handler-inner"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div> -->
          </div>
          <div class="index-module__availableBox--_6RuJ">
            <div
              class="index-module__availableRow--cFPI9"
              data-testid="max-asset"
            >
            <div
              class="index-module__availableRow--cFPI9"
              data-testid="max-trade"
            >
              <div  style="margin-top:10px;">
                <span class="index-module__text--CkXXN">{{$t('message.home.keyong')}}:</span
                ><span class="index-module__value--c_ufQ">{{ volume }} USDT</span>
              </div>
            </div>
              <!-- <i
                class="icon iconfont icon-Mul_transfer index-module__transferIcon--YqAMp"
              ></i> -->
            </div>
              <div class="index-module__availableItem--k0ONJ">
                <div>
                  <span class="index-module__text--CkXXN">{{$t('message.home.kemairu')}}:</span
                  ><span class="index-module__value--c_ufQ">{{ buyGetVolume }} {{ pageData.symbol | filterLoginStatu }}</span>
                </div>
              </div>
            <!-- <div
              class="index-module__availableRow--cFPI9"
              data-testid="max-trade"
            >
              <div>
                <span class="index-module__text--CkXXN">手续费:</span
                ><span class="index-module__value--c_ufQ">{{ buyFee }} USDT</span>
              </div>
            </div>             -->
          </div>
          <div class="place-order-form-splitter"></div>
          <div class="submit-btn-box-container">
            <div class="submit-btn-box">
              <button
                v-if="spToken"
                @click="buyCurrency"
                side="buy"
                type="button"
                class="okui-btn btn-sm btn-fill-green submit-btn long"
              >
                <span class="btn-content">{{$t('message.home.mairu')}}</span>
              </button>
              <button
                v-else
                side="buy"
                type="button"
                class="okui-btn btn-sm btn-fill-green submit-btn long"
                @click="goRouter('/login')"
              >
                <span class="btn-content">{{$t('message.home.dengluhoujiaoyi')}}</span>
              </button>
            </div>
          </div>
        </div>
        <div class="common-form-box" id="rightPoForm" style="margin-left: 16px">
          <div class="place-order-input-box">
            <div class="input-label-box">{{$t('message.home.maichujia')}} (USDT)</div>
            <div class="input-item-input">
              <div
                class="okui-input input-sm input-item-number-input input-has-value"
              >
                <div class="okui-input-box no-padding-right">
                  <input
                    v-model="sellPrice"
                    inputmode="decimal"
                    max="Infinity"
                    step="0.1"
                    :placeholder="$t('message.home.qingshurujiage')"
                    name="price"
                    autocomplete="off"
                    min="0"
                    type="text"
                    class="okui-input-input"
                    autocapitalize="off"
                    autocorrect="off"
                    value=""
                    :disabled="type == 'opponent' ? true : false"
                    style="transition: font-size 100ms ease 0s"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="place-order-input-box">
            <div class="input-label-box">{{$t('message.home.maichushuliang')}}({{ pageData.symbol | filterLoginStatu }})</div>
            <div class="input-item-input">
              <div class="okui-input input-sm input-item-number-input">
                <div class="okui-input-box">
                  <input
                    v-model="sellNum"
                    @input="changeSellNum"
                    @blur="blurSellNum"
                    inputmode="decimal"
                    max="Infinity"
                    step="0.01"
                    name="total"
                    autocomplete="off"
                    min="0"
                    :placeholder="$t('message.home.qingshurushuliang')"
                    type="text"
                    class="okui-input-input"
                    autocapitalize="off"
                    autocorrect="off"
                    value=""
                    style="transition: font-size 100ms ease 0s"
                  />
                  <div class="okui-input-suffix"></div>
                </div>
              </div>
            </div>
          <div class="block" style="margin-top:20px;">
            <el-slider @change="changesSellValue"
              v-model="sellSliderValue"
              :step="10" show-stops>
            </el-slider>
          </div>      

            <!-- <div class="okui-slider okui-slider-sm input-item-slider">
              <div class="okui-slider-content">
                <div class="okui-slider-clickable">
                  <div class="okui-slider-track">
                    <div class="okui-slider-mark" style="width: 0%"></div>
                    <div>
                      <div
                        class="okui-slider-mark-node okui-slider-mark-node-active"
                        style="left: 0%"
                      >
                        <div class="okui-slider-mark-node-text">0</div>
                      </div>
                      <div class="okui-slider-mark-node" style="left: 25%">
                        <div class="okui-slider-mark-node-text"></div>
                      </div>
                      <div class="okui-slider-mark-node" style="left: 50%">
                        <div class="okui-slider-mark-node-text"></div>
                      </div>
                      <div class="okui-slider-mark-node" style="left: 75%">
                        <div class="okui-slider-mark-node-text"></div>
                      </div>
                      <div class="okui-slider-mark-node" style="left: 100%">
                        <div class="okui-slider-mark-node-text">100%</div>
                      </div>
                    </div>
                    <div class="okui-slider-handler" style="left: 0%">
                      <div class="okui-popup okui-tooltip okui-tooltip-neutral">
                        <div class="okui-slider-handler-inner"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div> -->
          </div>
          <div class="index-module__availableBox--_6RuJ">
            <div
              class="index-module__availableRow--cFPI9"
              data-testid="max-asset"
            >
              <div class="index-module__availableItem--k0ONJ">
                <div  style="margin-top:14px;">
                  <span class="index-module__text--CkXXN">{{$t('message.home.kemai')}}:</span
                  ><span class="index-module__value--c_ufQ">{{ currencyVolume }} {{ pageData.symbol | filterLoginStatu }}</span>
                </div>
              </div>
              <!-- <i
                class="icon iconfont icon-Mul_transfer index-module__transferIcon--YqAMp"
              ></i> -->
            </div>
            <div
              class="index-module__availableRow--cFPI9"
              data-testid="max-trade"
            >
              <div>
                <span class="index-module__text--CkXXN">{{$t('message.home.kede')}}:</span
                ><span class="index-module__value--c_ufQ">{{ sellGetVolume }} USDT</span>
              </div>
            </div>
            <!-- <div
              class="index-module__availableRow--cFPI9"
              data-testid="max-trade"
            >
              <div>
                <span class="index-module__text--CkXXN">手续费:</span
                ><span class="index-module__value--c_ufQ">{{ sellFee }} USDT</span>
              </div>
            </div>             -->
          </div>
          <div class="place-order-form-splitter"></div>
          <div class="submit-btn-box-container">
            <div class="submit-btn-box">
              <button
                v-if="spToken"
                @click="sellCurrency"
                side="buy"
                type="button"
                class="okui-btn btn-sm btn-fill-red submit-btn long"
              >
                <span class="btn-content">{{$t('message.home.maichu')}}</span>
              </button>
              <button
                v-else
                side="buy"
                type="button"
                class="okui-btn btn-sm btn-fill-red submit-btn long"
                @click="goRouter('/login')"
              >
                <span class="btn-content">{{$t('message.home.dengluhoujiaoyi')}}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import Axios from "@/api/currency/currency";
import { EventBus } from "@/event-bus";
export default {
  name: "currencyTrade",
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
      spToken: "",
      type: "opponent", //类型
      buyFee: "0", //买入手续费
      volume: "", //USDT钱包余额
      buySessionToken: "",
      sellFee: "0", //卖出手续费
      currencyVolume: "", //币种钱包余额
      sellSessionToken: "",
      symbol: "btc", //币种
      buyNum: "", //买入数量
      buyPrice: "", //买入的交易价格
      buyGetVolume: "", //买入可得币的数量
      sellNum: "", //卖出数量
      sellPrice: "", //卖出的交易价格
      sellGetVolume: "", //卖出可得USDT数量
      sliderValue:0, //买入的进度条初始值
      sellSliderValue:0 //卖出的进度条初始值
    };
  },
  watch: {
    clickData(val) {
        if (this.type == "limit") {
          this.buyPrice = val
          this.sellPrice = val
      }
    },
    "$route.params.id"(val) {
      this.getSellView();
    },
    pageData(val) {
      this.pageData = val;
      if (this.type == "opponent") {
        this.buyPrice = val.close;
        this.sellPrice = val.close;
      }
    },
  },
  mounted() {
    this.spToken = localStorage.getItem("spToken");
    this.getBuyView();
    this.getSellView();
  },
  filters: {
    filterLoginStatu(val) {
      if (typeof val == "string") {
        return val.toUpperCase();
      }
    },
  },
  methods: {
    //路由跳转
    goRouter(params) {
      this.$router.push(params);
    },
    //委托类型切换
    entrustBtn(type) {
      this.type = type;
    },
    //买入开仓页面参数
    getBuyView() {
      Axios.BuyOpenView().then((res) => {
        this.buyFee = res.data.fee;
        this.volume = res.data.volume;
        this.buySessionToken = res.data.session_token;
      });
    },
    //买入数量改变，计算可买入的币种数量
    changeBuyNum() {
      if (this.buyNum) {
        Axios.getbuySellFee({
          symbol: "USDT",
          symbol_to: this.pageData.symbol,
          volume: this.buyNum,
        }).then((res) => {
          this.buyGetVolume = res.data.get_volume;
        });
      }
    },
    //失去焦点判断最大可买入数量
    blurBuyNum() {
      if (this.buyNum > this.volume) {
        this.buyNum = this.volume;
      }
    },
    //买入
    buyCurrency() {
      if (!this.buyPrice) {
        this.$message.warning(this.$t('message.home.qingshurujiage'));
        return;
      }

      if (!this.buyNum) {
        this.$message.warning(this.$t('message.home.qingshurushuliang'));
        return;
      }

      if (this.volume <= 0) {
        this.$message.warning(this.$t('message.home.yuebuzuqingxianchongzhi'));
        return;
      }

      Axios.currencyBuy({
        volume: this.buyNum,
        session_token: this.buySessionToken,
        symbol: this.pageData.symbol,
        price: this.buyPrice,
        order_price_type: this.type,
      }).then((res) => {
        if (res.code == 0) {
          this.$message.success(this.$t('message.home.caozuochenggong'));
          EventBus.$emit("showlist", { type: this.type });
        }
          this.getSellView();
          this.getBuyView();
      });
    },
    //卖出页面参数
    getSellView() {
      Axios.SellOpenView({
        symbol: this.$route.params.id,
      }).then((res) => {
        this.sellFee = res.data.fee;
        this.currencyVolume = res.data.volume;
        this.sellSessionToken = res.data.session_token;
      });
    },
    //卖出数量改变
    changeSellNum() {
      if (this.sellNum) {
        Axios.getbuySellFee({
          symbol: this.pageData.symbol,
          symbol_to: "USDT",
          volume: this.sellNum,
        }).then((res) => {
          this.sellGetVolume = res.data.get_volume;
        });
      }
    },
    blurSellNum() {
      //输入数量大于可卖数量，直接等于可卖数量
      if (this.sellNum >= this.currencyVolume) {
        this.sellNum = this.currencyVolume;
      }
    },
    //卖出
    sellCurrency() {
      if (!this.sellPrice) {
        this.$message.warning(this.$t('message.home.qingshurujiage'));
        return;
      }

      if (!this.sellNum) {
        this.$message.warning(this.$t('message.home.qingshurushuliang'));
        return;
      }

      Axios.currencySell({
        volume: this.sellNum,
        session_token: this.sellSessionToken,
        symbol: this.pageData.symbol,
        price: this.sellPrice,
        order_price_type: this.type,
      }).then((res) => {
        if (res.code == 0) {
          this.$message.success(this.$t('message.home.caozuochenggong'));
        }
        this.getSellView();
        this.getBuyView();        
      });
    },
    changeBuyValue() {
      this.buyNum = this.volume * this.sliderValue/100;
      this.changeBuyNum();
    },
    changesSellValue() {
      this.sellNum = this.currencyVolume * this.sellSliderValue/100;
      this.changeSellNum();
    }
  },
};
</script>
<style scoped>
@import url("../../../assets/\ perpeContract..css");
</style>
