<!-- 钱包总览 -->
<template>
  <div class="right-view">
      <div class="right-header">
          <div class="right-header-box">
              <div>{{ $t('message.user.qianbaozonglan') }}</div>
              <div>
                <el-button type="primary" style="width:100px;margin-right:10px;" @click="goRecharge">{{ $t('message.user.chongzhi') }}</el-button>    
                <button class="light-grey-button"  @click="goWithdraw">{{ $t('message.user.tixian') }}</button>
                <button class="light-grey-button"  @click="goExchange">{{ $t('message.user.duihuan') }}</button>
              </div>
          </div>
      </div>
      <div class="wallet-box">
          <div>
              <div class="asset-box padding-left-right20 ">
                <div class="assets-title flex-row-center">
                    <p> {{ $t('message.user.zongzicanguzhi') }}</p>
                    <div  class="margin-left10 mouse-cursor"  @click.stop="smallEyes">
                        <img src="../../assets/newImages/icon-image/wallet-overview/eyeClose.png" width="28px" height="28px" v-show="eyetel"/>
                        <img src="../../assets/newImages/icon-image/wallet-overview/eyeOpen.png"  width="28px" height="28px" v-show="!eyetel"/>
                    </div>
                </div>
                  <div class="assets-size" v-if="!eyetel">
                      <span class="assets-black">{{ total }}</span>
                      <span class="assets-grey">≈{{ exchangerateValue.currency_symbol }} {{ (total * exchangerateValue.rate).toFixed(2) }}</span>
                  </div>
                  <div class="assets-size" v-else>
                      <span class="assets-black">********</span>
                      <span class="assets-grey">≈ {{ exchangerateValue.currency_symbol }} ********</span>
                  </div>
              </div>
              <div class="wallet-content-box margin-top20" :style="{ 'width':(listData.length==0 ?'50%':'')}">
                  <div>
                      <div class="flex-row-center">
                        <img src="../../assets/newImages/icon-image/wallet-overview/spot-account.png" alt="" class="assets-icon"/>
                        <div class="margin-left10">{{ $t('message.user.xianhuozhanghu') }}</div>
                      </div>
                      <div v-if="!eyetel">{{ money_all_coin }} USDT  ≈ {{ exchangerateValue.currency_symbol }} {{ (money_all_coin * exchangerateValue.rate).toFixed(2) }}</div>
                      <div v-else> ********  USDT  ≈ {{ exchangerateValue.currency_symbol }} ********</div>
                  </div>
                  <div>
                      <div class="flex-row-center">
                       <img src="../../assets/newImages/icon-image/wallet-overview/financial-assets.png" alt="" class="assets-icon"/>
                        <div class="margin-left10">{{ $t('message.user.licaizichan') }}</div>
                      </div>
                      <div v-if="!eyetel">{{ money_finance }} USDT  ≈ {{ exchangerateValue.currency_symbol }} {{ (money_finance * exchangerateValue.rate).toFixed(2) }}</div>
                      <div v-else> ********  USDT  ≈ {{ exchangerateValue.currency_symbol }} ********</div>
                  </div>
                  <div>
                      <div class="flex-row-center">
                        <img src="../../assets/newImages/icon-image/wallet-overview/mining.png" alt="" class="assets-icon"/>
                        <div class="margin-left10">{{ $t('message.user.kuangjizichan') }}</div>
                      </div>
                      <div v-if="!eyetel">{{ money_miner }} USDT  ≈ {{ exchangerateValue.currency_symbol }} {{ (money_miner * exchangerateValue.rate).toFixed(2) }}</div>
                      <div v-else> ********  USDT  ≈ {{ exchangerateValue.currency_symbol }} ********</div>
                  </div>
                  <div>
                      <div class="flex-row-center">
                        <img src="../../assets/newImages/icon-image/wallet-overview/sustainable-contract.png" alt="" class="assets-icon"/>
                        <div class="margin-left10">{{ $t('message.user.yongxuheyuezichan') }}</div>
                      </div>
                      <div v-if="!eyetel">{{ money_contract }} USDT  ≈  {{ exchangerateValue.currency_symbol }} {{ (money_contract * exchangerateValue.rate).toFixed(2) }} </div>
                      <div v-else> ********  USDT  ≈ {{ exchangerateValue.currency_symbol }} ********</div>
                  </div>
                  <div>
                      <div class="flex-row-center">
                        <img src="../../assets/newImages/icon-image/wallet-overview/delivery-contract.png" alt="" class="assets-icon"/>
                        <div class="margin-left10">{{ $t('message.user.jiaogeheyuezichan') }}</div>
                      </div>
                      <div v-if="!eyetel">{{ money_futures }} USDT  ≈  {{ exchangerateValue.currency_symbol }} {{ (money_futures * exchangerateValue.rate).toFixed(2) }}</div>
                      <div v-else> ********  USDT  ≈ {{ exchangerateValue.currency_symbol }} ********</div>
                  </div>
              </div>
          </div>
          <!-- 充提记录 -->
          <div class="recharge-withdraw-box" v-if="listData.length>0">
             <div class="margin-bottom20">
                <div class="font-size20">{{ $t('message.user.jinqichongtijilu') }}</div>
                <button class="light-grey-button"  @click="goWalletHistory">{{ $t('message.user.chakanquanbu') }}</button>
             </div>
             <div class="list-view" v-for="(item,index) in listData" :key="item+index">
                <div class="flex-row-center">
                   <img src="../../assets/newImages/icon-image/wallet-overview/recharge.png" alt="" class="assets-icon" v-if="item.category=='recharge'"/>
                   <img src="../../assets/newImages/icon-image/wallet-overview/withdraw.png" alt="" class="assets-icon" v-else/>
                   <div class="flex-column">
                      <div v-if="item.category=='recharge'">{{ $t('message.user.chongzhi') }}</div>
                      <div v-else>{{ $t('message.user.tixian') }}</div>
                      <div class="linght-grey-color">{{ item.createTimeStr }}</div>
                   </div>
                </div>
                <div class="flex-column" style="text-align:right;">
                  <div>{{ item.amount }}  {{ item.wallet_type }}</div>
                  <div class="red" v-if="item.status==0">{{ $t('message.user.querenzhong') }}</div>
                  <div class="green" v-if="item.status==1">{{ $t('message.user.chenggong') }}</div>
                  <div class="red" v-if="item.status==2">{{ $t('message.user.shibai') }}</div>
                </div>
             </div>
             <!-- <div>
                <div class="flex-row-center">
                   <img src="../../assets/newImages/icon-image/wallet-overview/no-recharge.png" alt="" class="assets-icon"/>
                   <div class="flex-column">
                      <div>{{ $t('message.user.chongzhiweidaozhang') }}</div>
                      <a class="linght-grey-color contract-line">{{ $t('message.user.lianxikefu') }}</a>
                   </div>
                </div>
             </div> -->
          </div>
      </div>
    </div>
</template>
<script>
export default {
  name:"SpotAccounts",
  data() {
    return {
      MenuChooseIndex: 0,
      total: 0,
      eyetel:false,
      money_all_coin:0,
      money_finance:0,
      money_miner:0,
      money_contract:0,
      money_futures:0,
      //充提列表
      listData:[]
    };
  },
  mounted() {
    this.getAssetsAll();
    this.getWalletHistory();
  },
  computed:{
    exchangerateValue() {
      return this.$store.state.exchangerateValue
    }
  },

  methods: {
    goRecharge() {
      this.$router.push({
        path:"/recharge"
      });
    },
    goWithdraw() {
      this.$router.push({
        path:"/withdraw"
      });
    },
    goExchange() {
      this.$router.push({
        path:"/exchange"
      });
    },
    //小眼睛图标切换
    smallEyes() {
        this.eyetel = !this.eyetel;
    },
    changeMenuIndex(index) {
      this.MenuChooseIndex = index;
    },
    //总账户资产
    getAssetsAll() {
      this.$fetch("api/assets!getAll.action")
        .then((res) => {
          if (res.code == 0) {
            this.total = res.data.total;
            this.money_all_coin = res.data.money_all_coin;
            this.money_finance = res.data.money_finance ||0;
            this.money_miner = res.data.money_miner ||0;
            this.money_contract = res.data.money_contract;
            this.money_futures = res.data.money_futures;
          }
        });
    },
    goWalletHistory() {
      this.$router.push({
        path:"/wallet/walletHistory"
      });
    },
    getWalletHistory() {
      this.$fetch("api/wallet!records.action",{
        page_no:1
      }).then((res) =>{
          if(res.code == '0'){
            this.listData = res.data.slice(0,5);
          }
      });
    }
  },
};
</script>
<style scoped lang="css">
.table_all >>> th.el-table__cell {
  background-color: #fafafa;
}

/* 资产 */
.wallet-box{
  display:flex;
}

.wallet-box>div{
  flex:1;
}

.wallet-box>div:nth-child(1){
  display:flex;
  flex-direction: column;
}


.wallet-content-box>div{
  display:flex;
  justify-content: space-between;
  padding:8px 20px;
}

.wallet-content-box>div:hover,.list-view:hover{
  cursor: pointer;
  background-color:#fafafa;
}

.wallet-content-box>div>div{
  line-height:50px;
}

.assets-icon{
  width:50px;
  height:50px;
}

/* 充提记录 */
.recharge-withdraw-box{
  margin-top:15px;
  padding:0 50px;
}

.recharge-withdraw-box>div{
  display:flex;
  justify-content: space-between;
}

.flex-column{
  display:flex;
  flex-direction: column;
  margin-left:10px;
}

.flex-column>div{
  margin:5px 0;
}

.list-view{
  margin-bottom:15px;
}

.contract-line{
  text-decoration:underline;
  cursor: pointer;
}

</style>
