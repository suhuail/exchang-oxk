<!-- 合约账户 -->
<template>
  <div class="right-view">
    <div class="right-header">
      <div class="right-header-box">
        <div>{{ $t("message.user.heyuezhanghu") }}</div>
        <div>
          <el-button type="primary" style="width:100px;margin-right:10px;" @click="goRecharge">{{ $t('message.user.chongzhi') }}</el-button>    
          <button class="light-grey-button" @click="goWithdraw">
            {{ $t("message.user.tixian") }}
          </button>
          <button class="light-grey-button" @click="goExchange">
            {{ $t("message.user.duihuan") }}
          </button>
        </div>
      </div>
    </div>
    <div class="padding-left-right20">
      <div class="margin-top-bottom20">
        <total-assets></total-assets>
        <div class="tab-customize-box">
          <div
            class="tab-customize"
            :class="heYueType == 0 ? 'tabActive' : ''"
            @click="ChooseHeYueType(0)"
          >
            {{ $t("message.user.yongxuheyue") }}
          </div>
          <div class="tab-customize" :class="heYueType == 1? 'tabActive':''" @click="ChooseHeYueType(1)">
             {{ $t("message.home.jiaogeheyue") }}
          </div>
        </div>
      </div>
      <!-- 永续合约列表 -->
      <el-table
        v-if="heYueType == 0"
        :data="tableData"
        class="width100"
        :header-cell-style="getRowClass"
        :row-style="rowStyles"
        style="margin: 20px 0"
      >
        <el-table-column prop="create_time" :label="$t('message.home.kaicangshijian')">
          <template slot-scope="scope">
            <div>{{ scope.row.create_time }}</div>
          </template>
        </el-table-column>        
        <el-table-column prop="name" :label="$t('message.user.heyue')">
          <template slot-scope="scope">
            <div>{{ scope.row.name }} {{ $t("message.user.yongxu") }}</div>
          </template>
        </el-table-column>
        <el-table-column
          prop="amount"
          :label="$t('message.user.shuliang')"
        ></el-table-column>
        <el-table-column
          prop="trade_avg_price"
          :label="$t('message.user.kaicangjiage')"
        ></el-table-column>
        <el-table-column
          prop="mark_price"
          :label="$t('message.user.biaojijiage')"
        ></el-table-column>
        <el-table-column prop="" :label="$t('message.user.weishixianyingkui')">
          <template slot-scope="scope">
            <div :class="scope.row.profit > 0 ? 'green' : 'red'">
              <span>{{ scope.row.profit }} </span>
              <span>({{ scope.row.change_ratio }}%)</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="" :label="$t('message.home.caozuo')">
            <template slot-scope="scope">
                <el-button type="primary" size="small"  @click="goDetail(scope.row.symbol)">{{ $t('message.home.home6')}}</el-button>
            </template>
       </el-table-column>
      </el-table>
      <!-- 交割合约列表 -->
      <el-table
        v-if="heYueType == 1"
        :data="deliveryData"
        class="width100"
        :header-cell-style="getRowClass"
        :row-style="rowStyles"
        style="margin: 20px 0"
      >
        <el-table-column prop="open_time" :label="$t('message.home.kaicangshijian')">
          <template slot-scope="scope">
            <div>{{ scope.row.open_time }}</div>
          </template>
        </el-table-column>      
        <el-table-column prop="name" :label="$t('message.user.heyue')">
          <template slot-scope="scope">
            <div>{{ scope.row.name }} {{ $t("message.user.jiaoge") }}</div>
          </template>
        </el-table-column>
        <el-table-column
          prop="amount"
          :label="$t('message.user.shuliang')"
        ></el-table-column>
        <el-table-column
          prop="open_price"
          :label="$t('message.user.kaicangjiage')"
        ></el-table-column>
        <!-- <el-table-column prop="mark_price" label="标记价格"></el-table-column> -->
        <el-table-column prop="" :label="$t('message.user.weishixianyingkui')">
          <template slot-scope="scope">
            <div :class="scope.row.profit > 0 ? 'green' : 'red'">
              <span>{{ scope.row.profit }} </span>
              <span>({{ scope.row.change_ratio }}%)</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="time_num" :label="$t('message.home.jiaogeshijian')">
          <template slot-scope="scope">
              <div>
                {{ scope.row.time_num }} {{ scope.row.time_unit}}
              </div>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script>
import totalAssets from "./components/totalAssets.vue";
import { mapGetters } from "vuex";
export default {
  components: { totalAssets },
  name: "contractAccounts",
  data() {
    return {
      total: 0,
      heYueType: 0,
      tableData: [
        {
          profit: 0,
          change_ratio: 0,
        },
      ],
      deliveryData: [],
      timer: null, //定时器
      futureTimer: null, //交割合约定时器
    };
  },
  mounted() {
    this.timer = setInterval(() => {
        if(this.existToken){
             this.getOrderList();
        }
     
    }, 1000);

    this.getAssetsAll();
  },
  methods: {
    goRecharge() {
      this.$router.push({
        path: "/recharge",
      });
    },
    goWithdraw() {
      this.$router.push({
        path: "/withdraw",
      });
    },
    goExchange() {
      this.$router.push({
        path: "/exchange",
      });
    },
    //总账户资产
    getAssetsAll() {
      this.$fetch("api/assets!getAll.action")
        .then((res) => {
          if (res.code == 0) {
            this.total = res.data.total;
          }
        });
    },
    //给表头设置背景颜色
    getRowClass({ rowIndex, columnIndex }) {
      if (rowIndex == 0) {
        return "background:#f8f8f9";
      }
    },
    //行高修改，需以对象形式返回
    rowStyles({ row, rowIndex }) {
      let styleJson = {
        height: "50px",
      };
      return styleJson;
    },
    ChooseHeYueType(index) {
      this.heYueType = index;
      if (this.heYueType == 0) {
        this.timer = setInterval(() => {
          this.getOrderList();
        }, 1000);
        clearInterval(this.futureTimer);
        this.futureTimer = null;
      } else {
        if (this.existToken) {
          this.futureTimer = setInterval(() => {
            this.getFutureList();
          }, 1000);
        }

        clearInterval(this.timer);
        this.timer = null;
      }
    },
    //获取永续合约持有仓位列表
    getOrderList() {
      if (this.existToken) {
        this.$fetch("api/contractOrder!list.action", {
          type: "orders",
          page_no: 1,
        }).then((res) => {
          this.tableData = res.data;
        });
      }
    },
    //交割合约持有仓位列表
    getFutureList() {
      if (this.existToken) {
        this.$fetch("api/futuresOrder!list.action", {
          type: "orders",
          page_no: 1,
        }).then((res) => {
          this.deliveryData = res.data;
        });
      }
    },
    goDetail(symbol) {
      this.$router.push(`/trade/${symbol}`);
    },  
  },
  computed: {
    ...mapGetters(["existToken"]),
  },
  //销毁定时器
  beforeDestroy() {
    clearInterval(this.timer);
    this.timer = null;
    clearInterval(this.futureTimer);
    this.futureTimer = null;
  },
};
</script>

<style scoped lang="css"></style>
