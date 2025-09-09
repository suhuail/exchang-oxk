<template>
    <div>
        <el-dialog
            :title="symbol"
            :visible.sync="visible"
            :close-on-click-modal="false"
            width="500px" center
            :modal-append-to-body="true"
            :append-to-body="true"
        >
        <div class="dialog-box">
            <div class="circleBox" v-show="showProgress">
            <el-progress type="circle" :percentage="percentValue" :color="'#FCD436'" :show-text="false" :width="150"
                        :stroke-width="12"></el-progress>
            <div class="circleCenter text-center">
                <div>
                  {{ day?day+' d ':'' }}
                  {{ hour?hour+' h ':''}}
                  {{ minute?minute+' m ':''}}
                  {{secound+' s'}}
                </div>
            </div>
            </div>
            <div v-show="showProfit" class="font-size18 text-center">
                <div v-if="detailData.profit>0" class="green"> {{$t('message.home.yingkui')}} {{ detailData.profit }} USDT</div>
                <div v-else class="red">{{$t('message.home.yingkui')}} {{ detailData.profit }} USDT</div>
            </div>
            <!-- {{ daojishi }} -->
            <div class="delivery-text margin-top20">
            <div>{{$t('message.home.gouamijia')}}</div>
            <div>{{ detailData.open_price }}</div>
            </div>
            <div class="delivery-text">
            <div>{{$t('message.home.xianjia')}}</div>
            <div  :class="{
              'green': detailData.state == 'created' && detailData.close_price *1 > detailData.open_price*1 || detailData.state !== 'created' && nowPrice*1 > detailData.open_price*1 ,
              'red': detailData.state == 'created' && detailData.close_price*1 < detailData.open_price*1 || detailData.state !== 'created' && nowPrice*1 < detailData.open_price*1 
              }" >{{ detailData.state == 'created' ? detailData.close_price :nowPrice }}</div>
            </div>
            <div class="delivery-text">
            <div>{{$t('message.home.fangxiang')}}</div>
            <div v-if="detailData.direction=='buy'" class="green">{{$t('message.home.kaiduo')}}</div>
            <div v-if="detailData.direction=='sell'" class="red">{{$t('message.home.kaikong')}}</div>
            </div>
            <div class="delivery-text">
            <div>{{$t('message.home.shuliang')}}</div>
            <div>{{ detailData.volume }}</div>
            </div>
            <div class="delivery-text">
            <div>{{$t('message.home.jiaogeshijian')}}</div>
            <div>
                {{ detailData.time_num }} {{ detailData.time_unit }}
            </div>
            </div>
        </div>
        <span slot="footer" class="dialog-footer">
            <el-button @click="visible = false">{{ $t('message.home.guanbi')}}</el-button>
            <el-button type="info" disabled v-if="!showBtn">{{$t('message.home.jixuxiadan')}}</el-button>
            <el-button type="info"  v-if="showBtn" @click="visible = false">{{$t('message.home.jixuxiadan')}}</el-button>
        </span>
        </el-dialog>
    </div>
</template>

<script>
import { mapGetters } from "vuex";
import Axios from "@/api/delivery/delivery"
import { EventBus } from "@/event-bus";
export default {
    props:{
        dialogVisible: { // 弹窗是否展示
            type: Boolean,
            default: false
        },
      pageData: {
        type: Object,
        default: function () {
          return {};
        },
      },               
    },    
  data() {
    return {
      percentValue: 100.00, //进度条的值
      daojishi: 30,//当前倒计时时间
      daojishi_status: null,//倒计时状态
      daojishi_d: 0,//倒计时天
      daojishi_h: 0,//倒计时 小时
      daojishi_m: 0,//倒计时分
      daojishi_s: 0,//倒计时 秒
      daojishi_baifenbi:0,//倒计时百分比
      showProgress:true, //是否显示倒计时进度条
      showProfit:false, //显示收益
      detailData:{}, //订单详情
      secound:"",
      minute:"",
      hour:"",
      day:"",
      nowPrice:"", //现价
      symbol:"",//币种 
      showBtn:false, //显示按钮
      order_no: "",
      timeout: null    
    }
  },
  watch: {
    pageData(val) {
      this.pageData = val;
      this.nowPrice = val.close;
    },
  },  
  computed:{
    ...mapGetters(["existToken"]),
    visible: {
        get(){
            return this.dialogVisible
        },
        set(val){
            this.$emit("update:dialogVisible", false)
        }       
    }
  },
  mounted() {
     EventBus.$on("showDetail", (obj) => {
        this.symbol = obj.symbol;
       this.order_no = obj.order_no
        if(obj.order_no) {
            if (this.existToken) {
              this.showProgress = true;
              this.showProfit = false
               this.futuresOrder(obj.order_no);
            }                
        }
     });
  },
  methods:{
    handleTimeEnd() {
      Axios.futuresDetail({
        order_no: this.order_no
      }).then((res) => {
        clearTimeout(this.timeout)
        this.timeout = null
        if (res.data.state !== 'created') {
          this.timeout = setTimeout(() => {
            this.handleTimeEnd(this.order_no)
          }, 1000)
        } else {
          this.showProfit = true;
          this.showBtn = true;
          this.detailData = res.data;
          console.log('pppp' + res)
        }

      })
    },
    //倒计时 天时分秒
    countTime() {
      const t = this
      if (t.daojishi > 0){
        t.deliveryTime = t.daojishi
        t.percentValue = t.percentValue - t.daojishi_baifenbi
      }
      if (t.daojishi == 0) {
        t.deliveryTime = 0
        t.percentValue = 0
        clearTimeout(t.daojishi_status);
        t.daojishi_status = undefined;
        //倒计时结束，关闭进度条显示盈亏数据
        this.showProgress = false;
        this.handleTimeEnd()
        return 1111;
      }
      let sub = t.daojishi;

      let day = parseInt(sub / 86400);
      let hour = parseInt(sub% 86400 / 3600);
      let min = parseInt((sub % 86400 % 3600) / 60);
      let sec = parseInt((sub % 86400 % 3600) % 60);
      t.secound = sec;
      t.day = day;
      t.hour = hour;
      t.minute = min;
      t.daojishi--;

      t.daojishi_status = setTimeout(()=>{
        t.countTime()
      }, 1000);

    },
    futuresOrder(order_no){
      const t = this
      Axios.futuresDetail({
        order_no: order_no
      }).then((res) => {
        this.detailData = res.data;
        //拆分时间
        let arr = res.data.remain_time.split(':');
        //生成剩余时间秒数
        let miaoshu = parseInt(arr[0])*3600 + parseInt(arr[1])*60 + parseInt(arr[2])

        //倒计时百分比计算
        t.daojishi_baifenbi = Math.round(100 / miaoshu * 100) / 100;
        // console.log(t.daojishi_baifenbi)
        //倒计时 时间 单位秒
        t.daojishi = miaoshu
        //提前清空定时器避免bug
        clearTimeout(t.daojishi_status);
        t.daojishi_status = undefined;
        t.percentValue = 100
        //倒计时方法
        t.countTime()
      })

    },    
  }
}
</script>

<style scoped>
.dialog-box {
  width: 250px;
  margin: 0 auto;
}

.circleBox {
  position: relative;
  text-align: center;
}

.circleCenter {
  width: 150px;
  text-align: center;
  position: absolute;
  top: 60px;
  left: 50px;
}

.delivery-text {
  display: flex;
}

.delivery-text > div {
  flex: 1;
  padding: 5px 0;
}

</style>