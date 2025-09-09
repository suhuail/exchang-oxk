
<template>
      <div class="right-padding">
        <div class="right-title">{{$t('message.user.qianbaolishi')}}</div>
        <el-form :inline="true" :model="formInline" class="margin-top20">
          <el-form-item :label="$t('message.user.leixing1')">
            <el-select v-model="formInline.category"  clearable  :laceholder="$t('message.user.xuanzeleixing')">
              <el-option :label="$t('message.user.chongzhi3')" value="recharge"></el-option>
              <el-option :label="$t('message.user.tixian2')" value="withdraw"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('message.user.shijian2')">
              <el-date-picker
                v-model="formInline.start_time"
                type="datetime"
                :placeholder="$t('message.user.xuanzekaishishijian')">
              </el-date-picker>
              <el-date-picker
                v-model="formInline.end_time"
                type="datetime"
                class="margin-left10"
                :placeholder="$t('message.user.xuanzejiehsushijian')">
              </el-date-picker>
          </el-form-item>
          <el-form-item :label="$t('message.user.zichan')">
              <el-select v-model="formInline.wallet_type" clearable :placeholder="$t('message.user.xuanzezichan')">
                <el-option
                  v-for="item in assetList"
                  :key="item.symbol"
                  :label="item.symbol"
                  :value="item.symbol">
                </el-option>
              </el-select>
          </el-form-item>
          <el-form-item :label="$t('message.user.zhuangtai2')">
            <el-select v-model="formInline.status" clearable :placeholder="$t('message.user.xuanzezhuangtai')">
              <el-option :label="$t('message.user.querenzhong2')" value="0"></el-option>
              <el-option :label="$t('message.user.chengong2')" value="1"></el-option>
              <el-option :label="$t('message.user.shibai2')" value="2"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="search">{{$t('message.user.chaxun2')}}</el-button>
          </el-form-item>
        </el-form>

        <!-- 列表内容 -->
        <div class="margin-top-bottom20">
            <el-table :data="tableData" class="width100" :header-cell-style="getRowClass" :row-style="rowStyles">
              <el-table-column prop="createTimeStr" :label="$t('message.user.shijian3')"></el-table-column>
              <el-table-column prop="order_no" :label="$t('message.user.dingdanhao2')"></el-table-column>
              <el-table-column prop="category" :label="$t('message.user.leixing2')">
                <template slot-scope="scope">
                    <div v-if="scope.row.category=='recharge'">{{$t('message.user.chongzhi4')}}</div>
                    <div v-else>{{$t('message.user.tixian3')}}</div>
                </template>
              </el-table-column>
              <el-table-column prop="amount" :label="$t('message.user.shuliang2')"></el-table-column>
              <el-table-column prop="wallet_type" :label="$t('message.user.zichan3')"></el-table-column>

              <el-table-column prop="status" :label="$t('message.user.zhuangtai5')">
                <template slot-scope="scope">
                    <div class="red" v-if="scope.row.status==0">{{$t('message.user.querenzhong4')}}</div>
                    <div class="green" v-if="scope.row.status==1">{{$t('message.user.chenggong5')}}</div>
                    <div class="red" v-if="scope.row.status==2">{{$t('message.user.shibai3')}}</div>
                </template>
              </el-table-column>
              <el-table-column :label="$t('message.user.caozuo3')">
                 <template  slot-scope="scope">
                     <el-button type="primary" size="small" @click="checkDetail(scope.row.order_no,scope.row.category)">{{$t('message.user.xiangqing')}}</el-button>
                 </template>
              </el-table-column>
            </el-table>
              <!-- 分页 -->
              <div class="page-box" v-if="tableLength>0">
                <i class="el-icon-arrow-left arrow-left-icon mouse-cursor" @click="lastBtn" v-if="pageNum>1"></i>
                <i class="el-icon-arrow-left arrow-left-icon"  v-if="pageNum==1"></i>
                <span class="page-num">{{ pageNum }}</span>
                <i class="el-icon-arrow-right arrow-right-icon mouse-cursor" @click="nextBtn" v-if="tableLength>0"></i>
                <i class="el-icon-arrow-right arrow-right-icon"  v-if="tableLength==0"></i>
              </div>
          <!-- 详情 -->
          <el-dialog
            :title="$t('message.user.xiangqing')"
            :visible.sync="detailDialog"
            width="50%"
            center>
              <div class="dialog-style">
                  <div class="dialog-content">
                    <p>{{$t('message.user.dingdanshijian3')}}</p>
                    <p>{{$t('message.user.dingdanhao3')}}</p>
                    <p>{{$t('message.user.jine2')}}</p>
                    <p>{{$t('message.user.bizhong4')}}</p>
                    <p>{{$t('message.user.shouxufei2')}}</p>
                    <p v-if="category=='withdraw'">{{$t('message.user.shoukuandizhi')}}</p>
                    <p v-if="category=='recharge'">{{$t('message.user.zhuanchudizhi')}}</p>
                    <p>hash{{$t('message.user.zhi')}}</p>
                    <p>{{$t('message.user.zhuangtai3')}}</p>
                  </div>
                  <div class="dialog-content">
                    <p>{{ detailData.create_time }}</p>
                    <p>{{ detailData.order_no }}</p>
                    <p>{{ detailData.amount}}</p>
                    <p>{{ detailData.coin }} </p>
                    <p>{{ detailData.fee}}</p>
                    <p v-if="category=='withdraw'"> {{ detailData.to }}</p>
                    <p v-if="category=='recharge'"> {{ detailData.from }}</p>
                    <p>{{ detailData.tx || '--'}}</p>
                    <p class="red" v-if="detailData.state==0">{{$t('message.user.querenzhong3')}}</p>
                    <p class="green" v-if="detailData.state==1">{{$t('message.user.chengoong')}}</p>
                    <p class="red" v-if="detailData.state==2">{{$t('message.user.shibai5')}}</p>
                  </div>
              </div>
          </el-dialog>
        </div>
    </div>
</template>
<script>
export default {
  name:"exchangeHistory",
  data() {
    return {
      formInline:{
        category:"",
        start_time:"",
        end_time:"",
        wallet_type:"",
        status:""
      },
      assetList:[], //资产列表数组
      tableData:[],//列表数组
      total:0,
      pageNum:1,
      tableLength:0,
      detailDialog:false,
      detailData:{},
      category:"",
    };
  },
  mounted() {
    this.getList();
    this.getAssets();
  },
  methods: {
    getAssets() {
      this.$fetch("api/item!list.action").then((res) =>{
          this.assetList = res.data;
      });
    },
    //获取列表数据
    getList() {
      this.$fetch("api/wallet!records.action",{
        category:this.formInline.category,
        start_time:this.formInline.start_time,
        end_time:this.formInline.end_time,
        wallet_type:this.formInline.wallet_type,
        status:this.formInline.status,
        page_no:this.pageNum
      }).then((res)=>{
        this.tableData = res.data;
        this.tableLength = res.data.length;
      });
    },
    search() {
       this.getList();
    },
    lastBtn() {
      this.pageNum--;
      this.getList();
    },
    nextBtn() {
      this.pageNum++;
      this.getList();
    },
    //给表头设置背景颜色
    getRowClass({ rowIndex,columnIndex}){
      if(rowIndex == 0){
        return "background:#f8f8f9"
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
    checkDetail(order_no,category) {
        this.detailDialog = true;
        this.category = category;
        let apiUrl = "";
        if(category=='recharge'){
          apiUrl = "api/rechargeBlockchain!get.action";
        }else{
          apiUrl = "api/withdraw!get.action";
        }

        this.$fetch(apiUrl,{
          order_no:order_no
        }).then((res)=>{
            this.detailData = res.data;
        });
    }
  },
};
</script>

