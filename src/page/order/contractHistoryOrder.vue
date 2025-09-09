<!-- 合约历史订单 -->
<template>
     <div class="right-padding">
        <div class="right-title">
          {{$t('message.user.heyuelishi')}}
        </div>
         <div class="tab-customize-box">
          <div
            class="tab-customize"
            :class="heYueType == 0 ? 'tabActive' : ''"
            @click="ChooseHeYueType(0)"
          >
            {{ $t("message.user.yongxuheyue") }}
          </div>
          <div class="tab-customize" :class="heYueType == 1 ? 'tabActive' : ''" @click="ChooseHeYueType(1)">
              {{ $t("message.home.jiaogeheyue") }}
          </div>
        </div>
        <!-- 列表内容 -->
        <div class="margin-top-bottom20" v-if="heYueType == 0">
            <el-table :data="tableData" class="width100" :header-cell-style="getRowClass" :row-style="rowStyles">
              <el-table-column prop="close_time"
                                :label="$t('message.user.shijian')"></el-table-column>
              <!-- <el-table-column prop="order_no" label="订单号"></el-table-column>  -->
              <el-table-column prop="name" :label="$t('message.user.bizhong')"></el-table-column>
              <el-table-column prop="direction" :label="$t('message.user.leixing')">
                  <template slot-scope="scope">
                      <div :class="scope.row.direction=='buy'?'green':'red'">
                          {{ scope.row.direction=='buy'?$t('message.home.kaiduo'):$t('message.home.kaikong') }}
                      </div>
                  </template>
              </el-table-column>
              <el-table-column prop="trade_avg_price" :label="$t('message.user.kaicangjiage')"></el-table-column>
              <el-table-column prop="amount_open" :label="$t('message.user.chengjiaoshuliang')"></el-table-column>
              <el-table-column prop="close_avg_price" :label="$t('message.user.pingcangjiage')"></el-table-column>
              <el-table-column prop="fee" :label="$t('message.user.shouxufei')"></el-table-column>
              <el-table-column prop="profit" :label="$t('message.user.shijiyingkui')">
                    <template slot-scope="scope">
                      <div :class="scope.row.profit>0?'green':'red'">
                          {{ scope.row.profit }}
                      </div>
                  </template>
              </el-table-column>
              <el-table-column prop="change_radio" :label="$t('message.user.shouyilv')+'(%)'">
                  <template slot-scope="scope" >
                      <div :class="scope.row.change_ratio>0?'green':'red'">
                          {{ scope.row.change_ratio }}
                      </div>
                  </template>
              </el-table-column>
              <el-table-column prop="state" :label="$t('message.user.zhuangtai')">
                    <template slot-scope="scope">
                      <div>
                          {{ scope.row.state=='created'? $t('message.user.yipingcang'):$t('message.user.chicang') }}
                      </div>
                  </template>
              </el-table-column>
            </el-table>
            <!-- 分页 -->
            <div class="page-box" v-if="tableLength>0">
              <i class="el-icon-arrow-left arrow-left-icon mouse-cursor" @click="lastBtn" v-if="pageNum>1"></i>
              <i class="el-icon-arrow-left arrow-left-icon"  v-if="pageNum==1"></i>
              <span class="page-num">{{ pageNum }}</span>
              <i class="el-icon-arrow-right arrow-right-icon mouse-cursor" @click="nextBtn" ></i>
              <i class="el-icon-arrow-right arrow-right-icon"  v-if="tableLength==0"></i>
            </div>
        </div>
        <div v-else>
          <div class="empty-box" data-testid="no-data" v-if=" currencyData.length == 0">
                  <span class="empty-icon"></span>
                  <span class="empty-desc">{{ $t('message.home.zanwujilu') }}</span>
                </div>
                <template v-if="currencyData.length > 0">
                    <!-- 仓位列表-->
                    <div class="delegate-box" >
                        <div class="delegate-title">
                            <div>{{ $t('message.home.jiaoyipingzhong') }}</div>
                            <div>{{ $t('message.home.kaicangshijian') }}</div>
                            <div>{{ $t('message.home.jiaoyifangxiang') }}</div>
                            <div>{{ $t('message.home.weituoshuliang2') }}</div>
                            <div>{{ $t('message.home.shouxufei') }}</div>
                            <div>{{ $t('message.home.jiaogeshijian') }}</div>
                            <div>{{ $t('message.home.goumaijia') }}</div>
                            <div>{{ $t('message.home.jiesuanjia') }}</div>
                            <div>{{ $t('message.home.yingkui') }}</div>
                          <!-- <div>订单号</div>
                            <div>订单状态</div>  -->
                            <div>{{ $t('message.home.daoqishijian') }}</div>
                        </div>
                        <div class="delegate-content" v-for="item in currencyData" :key="item.order_no">
                            <div>{{ item.name }}</div>
                            <div>{{ item.open_time }}</div>
                            <div v-if="item.direction == 'buy'" class="green">{{ $t('message.home.kaiduo') }}</div>
                            <div v-if="item.direction == 'sell'" class="red">{{ $t('message.home.kaikong') }}</div>
                            <div>{{ item.amount }}</div>
                            <div>{{ item.fee }}</div>
                            <div>{{ item.time_num }} {{ item.time_unit }}</div>
                            <div>{{ item.open_price }}</div>
                            <div>{{ item.close_price }}</div>
                            <div v-if="item.profit > 0" class="green">{{ item.profit }}</div>
                            <div v-if="item.profit < 0" class="red">{{ item.profit }}</div>
                          <!-- <div>{{ item.order_no }}</div>
                          <div v-if="item.state=='submitted'">已提交</div>
                            <div v-if="item.state=='created'">已完成</div> -->
        <!--                    <div>{{ item.settlement_time }}</div>-->
                          <div>{{ item.settlement_time }}</div>

                        </div>
                    </div>                 
                </template> 
        </div>
    </div>
</template>
<script>
import Axios from "@/api/delivery/delivery"
export default {
  name:"contractHistoryOrder",
  data() {
    return {
      tableData:[],//列表数组
      pageNum:1,
      tableLength:0,
      heYueType:0,
      currencyData: [],
      currencyDataLength: 0,
    };
  },
  mounted() {
    this.getList();
  },
  methods: {
    ChooseHeYueType(index) {
      this.pageNum = 1
      if (index == 0){
        this.getList()
      }else{
        this.getJgList()
      }
      this.heYueType = index;
     
    },
    getJgList(){
      Axios.futuresList({
        page_no: this.pageNum,
        type: 'hisorders',
        isAll: 1
      }).then((res) => {
        if (res.code == 0) {
          this.currencyData = res.data;
          this.currencyDataLength = res.data.length;
        }
      });
    },
    //获取永续列表数据
    getList() {
      this.$fetch("api/contractOrder!list.action",{
        page_no:this.pageNum,
        type:"hisorders",
        symbol:"",
      }).then((res)=>{
        this.tableData = res.data;
        this.tableLength = res.data.length;
      });
    },
    lastBtn() {
      this.pageNum--;
      this.getList();
    },
    nextBtn() {
      this.pageNum++;
      this.getList();
    },
    //给表头设置上边框线
    getRowClass({ rowIndex,columnIndex}){
      if(rowIndex == 0){
        return "border-top:1px solid #EBEEF5"
      }
    },
    //行高修改，需以对象形式返回
    rowStyles({ row,rowIndex}){
      let styleJson = {
        "height":"50px"
      }
      return styleJson;
    },
    OnClickPre() {
      this.$router.go(-1);
    },
  },
};
</script>
<style scoped>
.delegate-title{
  border-top: 1px solid #EBEEF5;
  border-bottom: 1px solid #EBEEF5;
}
.delegate-title,.delegate-content{
    display:flex;
    justify-content: center;
    align-content: center;
    padding:0 20px;
}
.delegate-title>div{
  color:#909399
}
.delegate-title>div,.delegate-content>div{
    flex:1;
    padding:15px 0;
}
</style>


