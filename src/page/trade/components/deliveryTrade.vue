<template>
  <!-- 交割合约开仓页面 -->
  <div>
    <div class="place-order-inner-common" style="width: 1043px">
      <!-- 交割时间 -->
      <div>
        <div class="white-color font-bold margin-bottom20">{{$t('message.home.jiaogeshijian')}}</div>
        <div class="dilivery-box">
          <div class="delivery-time-content" 
               v-for="(item,index) in list" :key="item.id" @click="timeBtn(item,index)">
            <div class="border-right-white font-bold" :class="activeIndex==index?'delivery-time-active':'delivery-time-grey'">{{
              item.time_num
            }}
              <span v-if="item.time_unit=='second'">s</span>
              <span v-if="item.time_unit=='minute'">m</span>
              <span v-if="item.time_unit=='hour'">h</span>
              <span v-if="item.time_unit=='day'">d</span>
            </div>
            <div :class="activeIndex==index?'delivery-border-active':'delivery-border-grey'">{{ item.profit_ratio }} %</div>
          </div>
        </div>
      </div>
      <div class="place-order-form-box">
        <div class="common-form-box" id="leftPoForm" style="margin-right: 16px">
          <div class="place-order-input-box">
            <div class="input-label-box">USDT</div>
            <div class="input-item-input">
              <div
                  class="okui-input input-sm input-item-number-input input-has-value"
              >
                <div class="okui-input-box no-padding-right">
                  <input v-model="buyPrice" @blur="blurBuyNum"
                         inputmode="decimal"
                         max="Infinity"
                         step="0.1"
                         :placeholder="$t('message.home.zuidijine')+`${buy_min}`"
                         name="price"
                         autocomplete="off"
                         min="0"
                         type="text"
                         class="okui-input-input"
                         autocapitalize="off"
                         autocorrect="off"
                         value=""
                         style="transition: font-size 100ms ease 0s"
                  />
                </div>
              </div>
            </div>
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
                <div>
                <span class="index-module__text--CkXXN">{{$t('message.home.keyong')}}:</span
                ><span class="index-module__value--c_ufQ">{{ volume }} USDT</span>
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
                <span class="index-module__text--CkXXN">{{$t('message.home.shouxufei')}}:</span
                ><span class="index-module__value--c_ufQ">{{ unit_fee*buyPrice }} USDT</span>
              </div>
            </div>
          </div>
          <div class="place-order-form-splitter"></div>
          <div class="submit-btn-box-container">
            <div class="submit-btn-box">
              <button v-if="spToken" @click="buyCurrency"
                      side="buy"
                      type="button"
                      class="okui-btn btn-sm btn-fill-green submit-btn long"
              >
                <span class="btn-content">{{$t('message.home.kaiduo')}}</span>
              </button>
              <button v-else
                      side="buy"
                      type="button"
                      class="okui-btn btn-sm btn-fill-green submit-btn long" @click="goRouter('/login')"
              >
                <span class="btn-content">{{$t('message.home.dengluhoujiaoyi')}}</span>
              </button>
            </div>
          </div>
        </div>
        <div class="common-form-box" id="rightPoForm" style="margin-left: 16px">
          <div class="place-order-input-box">
            <div class="input-label-box">USDT</div>
            <div class="input-item-input">
              <div
                  class="okui-input input-sm input-item-number-input input-has-value"
              >
                <div class="okui-input-box no-padding-right">
                  <input v-model="sellPrice"
                         inputmode="decimal"
                         max="Infinity"
                         step="0.1"
                         :placeholder="$t('message.home.zuidijine')+`${buy_min}`"
                         name="price"
                         autocomplete="off"
                         min="0"
                         type="text"
                         class="okui-input-input"
                         autocapitalize="off"
                         autocorrect="off"
                         value=""
                         style="transition: font-size 100ms ease 0s"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="index-module__availableBox--_6RuJ">
            <div
                class="index-module__availableRow--cFPI9"
                data-testid="max-asset"
            >
              <div class="index-module__availableItem--k0ONJ">
                <div>
                  <span class="index-module__text--CkXXN">{{$t('message.home.keyong')}}:</span
                  ><span class="index-module__value--c_ufQ">{{ volume }}</span>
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
                <span class="index-module__text--CkXXN">{{$t('message.home.shouxufei')}}:</span
                ><span class="index-module__value--c_ufQ">{{ unit_fee*sellPrice }} USDT</span>
              </div>
            </div>
          </div>
          <div class="place-order-form-splitter"></div>
          <div class="submit-btn-box-container" style="position: relative;top:4px;">
            <div class="submit-btn-box">
              <button v-if="spToken" @click="sellCurrency"
                      side="buy"
                      type="button"
                      class="okui-btn btn-sm btn-fill-red submit-btn long"
              >
                <span class="btn-content">{{$t('message.home.kaikong')}}</span>
              </button>
              <button v-else
                      side="buy"
                      type="button"
                      class="okui-btn btn-sm btn-fill-red submit-btn long" @click="goRouter('/login')"
              >
                <span class="btn-content">{{$t('message.home.dengluhoujiaoyi')}}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- 订单页弹窗  -->
    <delivery-detail-dialog :dialogVisible.sync="dialogVisible" :pageData="pageData"></delivery-detail-dialog>
  </div>
</template>
<script>
import Axios from "@/api/delivery/delivery"
import { EventBus } from "@/event-bus";
import deliveryDetailDialog from './deliveryDetailDialog.vue';
export default {
  components: { deliveryDetailDialog },
  name: 'deliveryTrade',
  props: {
      pageData: {
        type: Object,
        default: function () {
          return {};
        },
      },
  },
  data() {
    return {
      spToken: "",
      symbol: "btc",//币种
      volume: "", //USDT钱包余额
      sessionToken: "",
      list: [], //交割时间
      activeIndex: 0,
      buy_min: "", //最低金额
      buyPrice: "",//买入输入金额
      unit_fee: "0",//买入手续费
      sellPrice: "", //卖出输入金额
      sell_unit_fee: "0", //卖出手续费
      para_id: "", //交割时间id
      open_price: "", //开仓价格
      now_price: "", //当前币种实时价格
      dialogVisible: false,
      nowType: "", //当前方向
      currencyPrice: "",//当前数量
      deliveryTime: 100, //选中的交割时间值
      deliveryUnit: "",//选择中的交易时间单位
    }
  },
  watch: {
    '$route.params.id'(val){
      this.deliveryInfo();
    },
    pageData(val) {
      this.pageData = val;
      this.nowPrice = val.close;
    },
  },
  mounted() {
    this.spToken = localStorage.getItem('spToken');
    this.deliveryInfo();
  },
  methods: {
    //路由跳转
    goRouter(params) {
      this.$router.push(params);
    },
    //开仓页面参数
    deliveryInfo() {
      Axios.getFutures({
        symbol:this.$route.params.id,
        token:this.spToken
      }).then((res) => {
        this.volume = res.data.amount;
        this.sessionToken = res.data.session_token;
        this.list = res.data.para;
        if(res.data.para.length>0){
          console.log(res.data.para)
            this.buy_min = res.data.para[this.activeIndex].buy_min;
            this.unit_fee = res.data.para[this.activeIndex].unit_fee;
            this.para_id = res.data.para[this.activeIndex].para_id;
        }
      });
    },
    //点击交割时间
    timeBtn(item, index) {
      this.activeIndex = index;
      this.buy_min = item.buy_min;
      this.unit_fee = item.unit_fee;
      this.para_id = item.para_id;
      this.buyPrice = "";
      if (item.time_unit == 'second') {
        this.deliveryUnit = 's';
      } else if (item.time_unit == 'minute') {
        this.deliveryUnit = 'm';
      } else if (item.time_unit == 'hour') {
        this.deliveryUnit = 'h';
      } else if (item.time_unit == 'day') {
        this.deliveryUnit = 'd';
      }
    },
    //买入数量失去焦点
    blurBuyNum() {
      if (this.buyPrice <= this.buy_min) {
        this.buyPrice = this.buy_min;
      }
    },
    openOrder(type, currencyPrice) {
      const t = this
      Axios.futuresOpen({
        symbol:this.pageData.symbol,
        session_token: this.sessionToken,
        direction: type,
        amount: currencyPrice,
        para_id: this.para_id
      }).then((res) => {
        if (res.code == 0) {
          this.open_price = res.data.open_price;
          this.currencyPrice = currencyPrice;
          this.nowType = type;
          let obj = {
            order_no:res.data.order_no,
            symbol:this.pageData.symbol
          }
          EventBus.$emit("showDetail", obj);
          this.dialogVisible = true;
        }
        this.deliveryInfo();
      });
    },
    //买入
    buyCurrency() {
      if (!this.buyPrice) {
        this.$message.warning(this.$t('message.home.qingshurujine'));
        return;
      }
      if (this.volume <= 0 || this.volume < this.buy_min) {
        this.$message.warning(this.$t('message.home.yuebuzu'));
        return;
      }
      this.nowType = 'buy';
      this.currencyPrice = this.buyPrice;
      this.openOrder(this.nowType, this.currencyPrice);
    },
    //卖出
    sellCurrency() {
      if (!this.sellPrice) {
        this.$message.warning(this.$t('message.home.qingshurujine'));
        return;
      }
      if (this.volume <= 0) {
        this.$message.warning(this.$t('message.home.yuebuzuqingxianchongzhi'));
        return;
      }
      this.nowType = 'sell';
      this.currencyPrice = this.sellPrice;
      this.openOrder(this.nowType, this.currencyPrice);
    },
  }
};
</script>
<style scoped>
@import url('../../../assets/\ perpeContract..css');

.dilivery-box {
  display: flex;
  flex-wrap: wrap;
}

.delivery-time-content {
  flex: 1;
  min-width: 200px;
  margin-bottom: 20px;
  height: 35px;
  line-height: 35px;
  display: flex;
  align-content: center;
  justify-content: center;
  border-radius: 3px;
  flex-wrap: wrap;
  margin-right: 20px;
  cursor: pointer;
}

.delivery-time-active {
  background-color: #FCD535;
  color: black;
}

.delivery-time-grey{
  border-left: 1px solid #e5e5e5;
  border-right: 1px solid #e5e5e5;
  border-top: 1px solid #e5e5e5;
  border-bottom:1px solid #e5e5e5;
  border-right: none;
}

.delivery-border-active{
  border:1px solid #FCD535!important;
 
}

.delivery-border-grey{
    border: 1px solid #e5e5e5;
}

.delivery-time-content > div {
  flex: 1;
  text-align: center;
}

</style>
