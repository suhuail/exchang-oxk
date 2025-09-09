<template>
    <div class="right-padding">
        <div class="right-title">{{ $t('message.user.zhangbainjilu') }}</div>
      <!-- 列表内容 -->
      <div >
          <div class="margin-top-bottom20">
             <el-select v-model="selectValue" clearable :placeholder="$t('message.user.qingxuanzezhanghuleixing')" class="select-style"  style="width:250px;">
                <el-option
                    v-for="item in options"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  >
                </el-option>
            </el-select>
            <el-button type="primary" class="search-button" @click="getList">{{ $t('message.user.chaxun') }}</el-button>
          </div>
          <el-table :data="tableData" class="width100" :header-cell-style="getRowClass" :row-style="rowStyles">
            <el-table-column prop="createTimeStr" :label="$t('message.user.shijian')"></el-table-column>
            <el-table-column prop="category" :label="$t('message.user.zhanghu')+$t('message.user.leixing')">
                <template slot-scope="scope">
                  <div>{{ filterCategory(scope.row.category)}}</div>
              </template>
            </el-table-column>
            <el-table-column prop="content_type" :label="$t('message.user.miaoshu')">
                <template slot-scope="scope">
                  <div>{{ filterDescrible(scope.row.content_type)}}</div>
              </template>
            </el-table-column>
            <el-table-column prop="amount" :label="$t('message.user.jine')">
              <template slot-scope="scope">
                  <div style="color:green;" v-if="scope.row.amount>0">{{ scope.row.amount }} {{ scope.row.wallettype.toUpperCase() }}</div>
                  <div style="color:red;" v-if="scope.row.amount<0"> {{ scope.row.amount }} {{ scope.row.wallettype.toUpperCase() }}</div>
              </template>
            </el-table-column>
          </el-table>
          <!-- 分页 -->
          <div class="page-box">
            <i class="el-icon-arrow-left arrow-left-icon mouse-cursor" @click="lastBtn" v-if="pageNum>1"></i>
            <i class="el-icon-arrow-left arrow-left-icon"  v-if="pageNum==1"></i>
            <span class="page-num">{{ pageNum }}</span>
            <i class="el-icon-arrow-right arrow-right-icon mouse-cursor" @click="nextBtn" v-if="tableLength>0"></i>
            <i class="el-icon-arrow-right arrow-right-icon"  v-if="tableLength==0"></i>
          </div>
      </div>
    </div>
</template>
<script>
export default {
  name:"changeRecord",
  data() {
    return {
      //账户类型
      options: [
        {
          value: "coin",
          label: this.$t('message.user.fabijiaoyi'),
        },
        {
          value: "contract",
          label: this.$t('message.user.heyuejiaoyi'),
        },
        {
          value: "exchange",
          label: this.$t('message.user.bibijiaoyi'),
        },
        {
          value: "finance",
          label: this.$t('message.user.licai'),
        },
        {
          value: "miner_buy", 
          label: this.$t('message.user.kuangji'),
        }
      ],
      selectValue: "", //下拉选中的值
      tableData:[],//列表数组
      pageNum:1,
      tableLength:0,
    };
  },
  mounted() {
    this.getList();
  },
  methods: {
    //处理账户类型值
    filterCategory(name){
     switch(name){
        case 'coin':
          return this.$t('message.user.fabijiaoyi');
          break;
        case 'contract':
          return this.$t('message.user.heyuejiaoyi');
          break;
        case 'exchange':
          return this.$t('message.user.bibijiaoyi');
          break;
        case 'finance':
          return this.$t('message.user.licai');
          break;
        case 'miner':
         return this.$t('message.user.kuangji');
         break;
        case 'loan':
         return this.$t('message.user.zhiyajiebi');
         break;
        default:
          return '';
     }
    },
    //处理描述的返回值
    filterDescrible(name){
     switch(name){
        case 'withdraw':
          return this.$t('message.user.tibi');
          break;
        case 'recharge':
          return this.$t('message.user.chongbi');
          break;
        case 'contract_close':
          return this.$t('message.user.yongxuheyuepingcang');
          break;
        case 'contract_open':
          return this.$t('message.user.yongxuheyuejiancang');
          break;
        case 'contract_cancel':
          return this.$t('message.user.yongxuheyuechedan');
          break;
        case 'fee':
          return this.$t('message.user.shouxufei');
          break;
        case 'exchange_open':
          return this.$t('message.user.bibimairu');
          break;
        case 'exchange_close':
          return this.$t('message.user.bibimaichu');
          break;
        case 'exchange_cancel':
          return this.$t('message.user.bibichedan');
          break;
        case 'finance':
          return this.$t('message.user.licai');
          break;
        case 'finance_profit':
          return this.$t('message.user.licaishouyi');
          break;
        case 'finance_recom_profit':
          return this.$t('message.user.licaituiguangshouyi');
          break;
        case 'miner_buy':
          return this.$t('message.user.suocangkuangji');
          break;
        case 'miner_recom_profit':
          return this.$t('message.user.kuangjituiguangshouyi');
          break;
        case 'miner_profit':
          return this.$t('message.user.kuangjishouyi');
          break;
        case 'miner_back':
          return this.$t('message.user.kuangjishuhui');
          break;
        case 'fund_close':
          return this.$t('message.user.shuhui');
          break;
        case 'fund_open':
          return this.$t('message.user.goumai');
          break;
        case 'otc_sell':
          return this.$t('message.user.otcmaibi');
          break;
        case 'otc_buy':
          return this.$t('message.user.otcmaibi2');
          break;
        case 'otc_cancel':
          return this.$t('message.user.otcdingdanquxiao');
          break;
        case 'follow_up_fee':
          return this.$t('message.user.gendanshouxufei');
          break;
        case 'exchange_lever_close':
          return this.$t('message.user.quancanggangganpingcang');
          break;
        case 'exchange_lever_open':
          return this.$t('message.user.quancanggangganjiancang');
          break;
        case 'exchange_lever_interest':
          return this.$t('message.user.quancanggangganlixi');
          break;
        case 'finance_buy':
          return this.$t('message.user.goumai');
          break;
        case 'finance_back':
          return this.$t('message.user.shuhui');
          break;
        case 'loan_frozen':
          return this.$t('message.user.dongjie');
          break;
       case 'loan_add':
         return this.$t('message.user.jiedai');
         break;
        default:
          return "";
     }
    },
    //获取列表数据
    getList() {
      this.$fetch("api/moneylog!list.action",{
        page_no:this.pageNum,
        category:this.selectValue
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
.search-button{
 width:100px;
 margin-left:10px;
}
.select-style{
  width:200px;
  border-radius:4px;
}
</style>
