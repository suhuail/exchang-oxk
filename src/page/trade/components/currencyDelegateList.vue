<template>
 <!-- 币币交易委托列表页面  -->
  <div>
    <div
      data-v-f9db01ee=""
      class="react-grid-item react-draggable cssTransforms react-resizable"
      style="
        transform: translate(0px, 1037px);
        width: 80%;
        height: 326px;
        position: absolute;
      "
    >
      <div data-v-f9db01ee="" class="rgl-drag-zone">
        <div data-v-f9db01ee="" class="rgl-drag"></div>
      </div>
      <div data-v-f9db01ee="" class="account-box">
        <div data-v-f9db01ee="" class="account-tab-box">
          <div data-v-f9db01ee="" class="okui-tabs account-tab">
            <div
              data-v-f9db01ee=""
              class="okui-tabs-pane-list okui-tabs-pane-list-lg okui-tabs-pane-list-grey okui-tabs-pane-list-underline account-tab-header"
            >
              <div
                data-v-f9db01ee=""
                class="okui-tabs-pane-list-wrapper underline-special-style"
              >
                <div data-v-f9db01ee="" class="okui-tabs-pane-list-nav">
                  <div
                    data-v-f9db01ee=""
                    class="okui-tabs-pane-list-nav-icon icon-left icon-hide"
                  >
                    <i
                      data-v-f9db01ee=""
                      class="icon iconfont icon-Chevrons2 icon-left-inner"
                    ></i>
                  </div>
                  <div
                    data-v-f9db01ee=""
                    class="okui-tabs-pane-list-nav-icon icon-right icon-hide"
                  >
                    <i
                      data-v-f9db01ee=""
                      class="icon iconfont icon-Chevrons2"
                    ></i>
                  </div>
                </div>
                <div data-v-f9db01ee="" class="okui-tabs-pane-list-container">
                  <div data-v-f9db01ee="" class="okui-tabs-pane-list-flex">
                    <div  @click="changeCurrencyType('orders')" :class="type=='orders'?'okui-tabs-pane-underline-active':''"
                      data-v-f9db01ee=""
                      class="okui-tabs-pane okui-tabs-pane-lg okui-tabs-pane-grey okui-tabs-pane-underline okui-tabs-pane-no-padding"
                    >
                      {{$t('message.home.dangqianweituo')}}
                    </div>
                    <div  @click="changeCurrencyType('hisorders')" :class="type=='hisorders'?'okui-tabs-pane-underline-active':''"
                      data-v-f9db01ee=""
                      class="okui-tabs-pane okui-tabs-pane-lg okui-tabs-pane-grey okui-tabs-pane-underline okui-tabs-pane-no-padding"
                    >
                      {{$t('message.home.lishiweituo')}}
                    </div>
                    <div  @click="changeCurrencyType('opponent')" :class="type=='opponent'?'okui-tabs-pane-underline-active':''"
                      data-v-f9db01ee=""
                      class="okui-tabs-pane okui-tabs-pane-lg okui-tabs-pane-grey okui-tabs-pane-underline okui-tabs-pane-no-padding"
                    >
                      {{$t('message.home.chengjiaojilu')}}
                    </div>
                  </div>
                </div>
              </div>
              <div data-v-f9db01ee="" class="okui-tabs-pane-list-slot">
                <div data-v-f9db01ee="" class="account-slot-box"></div>
              </div>
            </div>
            <div data-v-f9db01ee="" class="okui-tabs-panel-list" v-if="!spToken">
              <div  @click="goRouter('/login')"
                data-v-f9db01ee=""
                class="okui-tabs-panel okui-tabs-panel-show"
              >
                <div
                  data-v-f9db01ee=""
                  data-testid="no-data"
                  class="empty-box no-login"
                >
                  <span data-v-f9db01ee="" class="empty-icon"></span
                  ><span data-v-f9db01ee="" class="empty-desc">{{$t('message.home.dengluhouchakan')}}</span
                  >
                  <el-button type="primary" size="small">{{$t('message.home.denglu')}}</el-button>
                </div>
              </div>
            </div>

             <div class="empty-box" data-testid="no-data" v-if="spToken && currencyData.length==0">
                <span class="empty-icon"></span
                ><span class="empty-desc">{{$t('message.home.zanwujilu')}}</span>
              </div>            
            <!-- 当前委托列表-->
            <div class="delegate-box" v-if="currencyData.length>0">
                <div class="delegate-title">
                    <div>{{$t('message.home.jiaoyipinzhong')}}</div>
                    <div>{{$t('message.home.weituoshijian')}}</div>
                    <div>{{$t('message.home.jiaoyifangxiang')}}</div>
                    <div>{{$t('message.home.weituoshuliang')}}</div>
                    <div>{{$t('message.home.shouxufei')}}</div>
                    <div>{{$t('message.home.dingdanleixing')}}</div>
                    <div>{{$t('message.home.xianjia')}}</div>
                    <div>{{$t('message.home.dingdanhao')}}</div>
                    <div>{{$t('message.home.dingdanzhaungtai')}}</div>
                    <div v-if="type=='orders'">{{$t('message.home.caozuo')}}</div>
                </div>
                <div class="delegate-content" v-for="item in currencyData" :key="item.order_no">
                    <div>{{ item.symbol.toUpperCase() }}</div>
                    <div>{{ item.create_time }}</div>
                    <div>{{ item.offset=='open' ? $t('message.home.mairu'): $t('message.home.maichu') }}</div>
                    <div>{{ item.volume }}</div>
                    <div>{{ item.fee }}</div>
                    <div>{{ item.order_price_type=='limit' ? $t('message.home.xianjia') :$t('message.home.shijia')}}</div>
                    <div>{{ item.price }}</div>
                    <div>{{ item.order_no }}</div>
                    <div v-if="item.state=='submitted'">{{$t('message.home.yitijiao')}}</div>
                    <div v-if="item.state=='canceled'">{{$t('message.home.yichexiao')}}</div>
                    <div v-if="item.state=='created'">{{$t('message.home.weituowancheng')}}</div>
                    <div v-if="type=='orders'" @click="cancelSingle(item.order_no)">
                       <div class="line-border-btn">
                          {{$t('message.home.chedan')}}
                       </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
      <span
        data-v-f9db01ee=""
        class="react-resizable-handle react-resizable-handle-se"
      ></span>
    </div>
  </div>
</template>
<script>
import Axios from "@/api/currency/currency"
import { EventBus } from "@/event-bus";
export default {
  name: "currencyDelegateList",
  props: {
    symbol: {
      type: String,
    },
  },
  data() {
    return {
        spToken:"",
        type:"opponent",//类型
        currencyData:[],
        currencyDataLength:0,
        pageNum:1,
        timer:undefined,//定时器
    };
  },
  mounted() {
    this.spToken = localStorage.getItem('spToken');
    this.getList(this.type);
     EventBus.$on("showlist", (type) => {
        if(type.type=='limit'){
          this.type = 'orders';
          this.timer = setInterval(() => {
            this.getList(this.type);
          }, 1000);
        }else if(type.type=='opponent') {
          this.type = 'opponent';
          this.getList(this.type);
        }
     });
  },
  //销毁定时器
  destroyed() {
      clearInterval(this.timer);
  },    
  methods:{
    //路由跳转
    goRouter(params) {
      this.$router.push(params);
    },
    //类型改变，限价委托加定时器，其它不加
    changeCurrencyType(type) {
        this.type = type;
        this.pageNum = 1;
        if(this.type == 'orders'){
          this.timer = setInterval(() => {
            this.getList(this.type);
          }, 1000);
        }else{
          clearInterval(this.timer);
          this.getList(this.type);
        }        
    },
    getList(type) {
      if(this.spToken){
        Axios.currencyTadeRecord({
            page_no:this.pageNum,
            type:type,
            isAll:1
        }).then((res) =>{
            if(res.code == 0){
                this.currencyData = res.data;
                this.currencyDataLength = res.data.length;
            }
        });
      }
    },
    //撤单（单个订单）
    cancelSingle(order_no) {
      Axios.cancelCurrencyOrder({
        order_no:order_no
      }).then((res)=>{
          if(res.code==0){
            this.$message.success(this.$t('message.home.chexiaochenggong'));
            this.type = "orders";
            this.getList(this.type);
          }
      });
    }
  }
};
</script>
<style scoped>
.delegate-box{
  padding-bottom:50px;
  height:330px;
  overflow:scroll;
}
.delegate-title{
    font-weight: bold;
}
.delegate-title,.delegate-content{
    display:flex;
    justify-content: center;
    align-content: center;
    padding:0 20px;
}

.delegate-title>div,.delegate-content>div{
    flex:1;
    padding:15px 0;
}

.line-grey-border{
  border-bottom:1px solid #d1d1d1;
}

.line-border-btn{
  border:1px solid #ccc;
  text-align: center;
  border-radius:4px;
  max-width:100px;
  height:28px;
  line-height:28px;
}

 .okui-tabs,.page-box{
  height:auto !important;
  overflow-x:scroll;
  overflow-y:scroll;
 }

</style>
