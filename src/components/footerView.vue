<template>
    <div class="footer-box">
        <div>
            <div class="content-view-box footer-view">
                <div class="left-footer">
                    <div>
                        <h5 class="font-size20 margin-top-bottom20">{{$t('message.home.dibu1')}}</h5>
                        <div class="link-box">
                            <div @click="goRouter('/aboutUs')">{{$t('message.home.dibu2')}}</div>
                            <!-- <div>{{$t('message.home.dibu3')}}</div> -->
                            <!-- <div>{{$t('message.home.dibu4')}}</div> -->
                            <div @click="goRouter('/serviceTerms')">{{$t('message.home.dibu5')}}</div>
                            <div @click="goRouter('/privacy')">{{$t('message.home.dibu6')}}</div>
                            <div @click="goRouter('/my/announcement')">{{$t('message.home.dibu7')}}</div>
                            <!-- <div>{{$t('message.home.dibu8')}}</div> -->
                        </div>
                    </div>
                    <div>
                        <h5 class="font-size20 margin-top-bottom20">{{$t('message.home.dibu9')}}</h5>
                        <div class="link-box">
                            <div @click="goapp">{{$t('message.home.dibu10')}}</div>
                            <div @click="goRouter('/recharge')">{{$t('message.home.dibu11')}}</div>
                            <div @click="goRouter('/promote')">{{$t('message.home.dibu12')}}</div>
                            <div @click="goRouter('/order/changeRecord')">{{$t('message.home.dibu13')}}</div>
                            <div @click="goRouter('/wallet/contractAccounts')">{{$t('message.home.dibu14')}}</div>
                            <div @click="goRouter({path:'/trade/btc',query: { timestamp: Date.now(),RouterName:'sustainable' }})">{{$t('message.home.dibu15')}}</div>
                        </div>
                    </div>
                    <!-- <div>
                        <h5 class="font-size20 margin-top-bottom20">{{$t('message.home.dibu16')}}</h5>
                        <div class="link-box">
                            <div @click="goRouter('/my/helpCenter')">{{$t('message.home.dibu17')}}</div>
                            <div>{{$t('message.home.dibu18')}}</div>
                            <div>{{$t('message.home.dibu19')}}</div>
                            <div>{{$t('message.home.dibu20')}}</div> 
                            <div>{{$t('message.home.dibu21')}}</div>
                        </div>
                    </div> -->
                    <div>
                        <h5 class="font-size20 margin-top-bottom20">{{$t('message.home.dibu22')}}</h5>
                        <div class="link-box">
                            <div @click="goRouter('/my/helpCenter')">{{$t('message.home.dibu17')}}</div>
                            <div @click="goRouter('/recharge')">{{$t('message.home.dibu23')}}</div>
                            <div @click="goRouter({path:'/trade/btc',query: { timestamp: Date.now(),RouterName:'SpotGoods' }})">{{$t('message.home.dibu24')}}</div>
                            <div @click="goRouter({path:'/trade/eth',query: { timestamp: Date.now(),RouterName:'SpotGoods' }})">{{$t('message.home.dibu25')}}</div>
                            <!-- <div>{{$t('message.home.dibu26')}}</div> -->
                        </div>
                    </div>
                </div>
                <div class="right-footer">
                    <div>
                        <h5 class="font-size20 margin-top-bottom20">{{$t('message.home.dibu27')}}</h5>
                        <div class="footer-icon-box">
                            <div>
                               <img src="../assets/newImages/home/telegram.png" alt=""/>
                            </div>
                            <div>
                                <img src="../assets/newImages/home/twitter.png" alt=""/>
                            </div>
                            <div>
                                <img src="../assets/newImages/home/whatsapp.png" alt=""/>
                            </div>
                        </div>
                    </div>
                    <div class="lange-view" @click="changeLangMoney('lang')">
                        <span>{{$t('message.home.dibu28')}}</span>
                        <img src="../assets/newImages/home/trangle.png" alt="" width="12px" height="13px">
                    </div>
                </div>
            </div>
        </div>
       <div class="copyright-box">
            <div class="content-view-box text-center">
                CopyRight @2018-2023 {{TITLE}} All Rights Reserved
            </div>
       </div>
       <lang-money-pup ref="lang_money_pup" />
    </div>
</template>

<script>
import langMoneyPup from "./langMoneyPup";
export default {
    name:"footerView",
    components: {
        langMoneyPup,
    },
    data() {
        return {
            host_url:""
        }
    },
    mounted() {
        this.host_url = window.location.hostname
    },
    methods: {
        goRouter(parmas){
            this.$router.push(parmas);
        },
        changeLangMoney(type) {
            this.$refs.lang_money_pup.isShowClick(type);
        },
        goapp() {
         if(localStorage.getItem("localLan") == 'en'){
            window.location.href = 'https://' + this.host_url+ "/app.html";
          }else if(localStorage.getItem("localLan") == 'cht') {
            window.location.href =  'https://' + this.host_url+ "/app-ft.html";
          }else if(localStorage.getItem("localLan") == 'zh-CN'){
            window.location.href =  'https://' + this.host_url+ "/app-cn.html";
          }
        }
    },
}

</script>

<style scoped>
.footer-view{
    display:flex;
}

.left-footer{
    flex:4;
    display:flex;
    padding:50px 0 40px 0;
}

.left-footer>div{
    flex:1;
    justify-content: space-around;
}


.right-footer{
    flex:2;
}


.link-box>div{
    padding-bottom:16px;
    font-size:16px;
    color:#707A8A;
    cursor: pointer;
}

.right-footer{
    padding-top:50px;
}

.right-footer>div>h5{
    margin-bottom:20px;
}

.right-footer>div:nth-child(1){
    width:138px;

}
.footer-icon-box{
    display:flex;
}

.footer-icon-box>div{
    flex:1;
    justify-content: space-around;
}
.footer-icon-box>div>img{
    display:inline-block;
    width:25px;
    height:26px;
}

.lange-view{
    display:flex;
    background-color:#ececec;
    width:150px;
    height:30px;
    line-height:30px;
    align-items: center;
    justify-content:space-around;
    font-size:12px;
    cursor: pointer;
    border:1px solid #e5e7eb;
    margin-top:58px;
}

.lange-view>img{
    margin-left:10px;
    margin-top:-5px;
}

/* 版权 */
.copyright-box>div{
    border-top:1px solid #2C2E3A;
    padding:30px 0;
    font-size:16px;
}
</style>
