<template>
 <!-- 交割合约仓位列表页面  -->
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
                    <div  @click="changeType('orders')" :class="type=='orders'?'okui-tabs-pane-underline-active':''"
                      data-v-f9db01ee=""
                      class="okui-tabs-pane okui-tabs-pane-lg okui-tabs-pane-grey okui-tabs-pane-underline okui-tabs-pane-no-padding"
                    >
                      {{$t('message.home.chiyoucangwei')}}
                    </div>
                    <div  @click="changeType('hisorders')" :class="type=='hisorders'?'okui-tabs-pane-underline-active':''"
                      data-v-f9db01ee=""
                      class="okui-tabs-pane okui-tabs-pane-lg okui-tabs-pane-grey okui-tabs-pane-underline okui-tabs-pane-no-padding"
                    >
                      {{$t('message.home.lishicangwei')}}
                    </div>
                  </div>
                </div>
              </div>
              <div data-v-f9db01ee="" class="okui-tabs-pane-list-slot">
                <div data-v-f9db01ee="" class="account-slot-box"></div>
              </div>
            </div>
            <div data-v-f9db01ee="" class="okui-tabs-panel-list" v-if="!spToken">
              <div @click="goRouter('/login')"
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
                <span class="empty-icon"></span>
                <span class="empty-desc">{{$t('message.home.zanwujilu')}}</span>
              </div>
              <template v-if="currencyData.length>0">
                  <!-- 仓位列表-->
                  <div class="delegate-box" >
                      <div class="delegate-title">
                          <div>{{$t('message.home.jiaoyipingzhong')}}</div>
                          <div>{{$t('message.home.kaicangshijian')}}</div>
                          <div>{{$t('message.home.jiaoyifangxiang')}}</div>
                          <div>{{$t('message.home.weituoshuliang2')}}</div>
                          <div>{{$t('message.home.shouxufei')}}</div>
                          <div>{{$t('message.home.jiaogeshijian')}}</div>
                          <div>{{$t('message.home.goumaijia')}}</div>
                          <div>{{$t('message.home.jiesuanjia')}}</div>
                          <div>{{$t('message.home.yingkui')}}</div>
                          <!-- <div>订单号</div>
                          <div>订单状态</div>  -->
                          <div>{{$t('message.home.daoqishijian')}}</div>
                          <div v-if="type=='orders'">{{$t('message.home.caozuo')}}</div>
                      </div>
                      <div class="delegate-content" v-for="item in currencyData" :key="item.order_no">
                          <div>{{ item.name }}</div>
                          <div>{{ item.open_time }}</div>
                          <div v-if="item.direction=='buy'" class="green">{{ $t('message.home.kaiduo') }}</div>
                          <div v-if="item.direction=='sell'" class="red">{{ $t('message.home.kaikong') }}</div>
                          <div>{{ item.amount }}</div>
                          <div>{{ item.fee }}</div>
                          <div>{{ item.time_num }} {{ item.time_unit }}</div>
                          <div>{{ item.open_price }}</div>
                          <div>{{ item.close_price }}</div>
                          <div v-if="item.profit>0" class="green">{{ item.profit }}</div>
                          <div v-if="item.profit<0" class="red">{{ item.profit }}</div>
                          <!-- <div>{{ item.order_no }}</div>
                          <div v-if="item.state=='submitted'">已提交</div>
                          <div v-if="item.state=='created'">已完成</div> -->
      <!--                    <div>{{ item.settlement_time }}</div>-->
                        <div>{{ item.settlement_time }}</div>
                        <div v-if="type=='orders'" class="mouse-cursor" @click="openDetail(item)">
                          {{$t('message.home.xiangqing')}}
                        </div>

                      </div>
                  </div>                 
              </template>             
          </div>
        </div>
      </div>
      <span
        data-v-f9db01ee=""
        class="react-resizable-handle react-resizable-handle-se"
      ></span>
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
  name: "deliveryDelegateList",
  components: { deliveryDetailDialog },  
  props: {
      pageData: {
        type: Object,
        default: function () {
          return {};
        },
      },
  },  
  watch: {
    pageData(val) {
      this.pageData = val;
      this.nowPrice = val.close;
    }  
  },    
  data() {
    return {
        spToken:"",
        type:"orders",//类型
        currencyData:[],
        symbol:'btc',
        currencyDataLength:0,
        pageNum:1,
        timer:undefined, //定时器
        dialogVisible: false,
    };
  },
  mounted() {
      this.spToken = localStorage.getItem('spToken');
      this.timer = setInterval(() => {
        this.getList(this.type);
      }, 1000);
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
    changeType(type) {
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
        Axios.futuresList({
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
    openDetail(item) {
      let obj = {
          order_no:item.order_no,
          symbol:item.symbol
      }
      EventBus.$emit("showDetail", obj);
      this.dialogVisible = true;
    },   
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
 .okui-tabs{
  height:auto !important;
 }

</style>
