<!-- 矿池锁仓页面 -->
<template>
  <div>
    <div class="miner-background">
      <div class="wealth-header content-view-box">
        <div class="wealth-left">
          <h3 class="theme-color" style="font-size: 28px; line-height: 28px">
            {{ $t("message.user.chang3") }}
          </h3>
          <p style="padding-top: 10px">{{ $t("message.user.chang4") }}</p>
        </div>
        <div class="wealth-right">
          <div>
            <p>{{ $t("message.user.dingdan") }}</p>
            <p>
              {{ (amount_sum * 1).toFixed(4) }}
              {{ outputCurrency ? outputCurrency.toUpperCase() : "USDT" }}
            </p>
            <p>≈ $ {{ (amountSumValue * 1).toFixed(4) }}</p>
            <a class="theme-color" @click="goAccounts">{{
              $t("message.user.zhanghu")
            }}</a>
          </div>
          <div>
            <p>{{ $t("message.user.rishouyi") }}</p>
            <p>
              {{ (today_profit * 1).toFixed(4) }}
              {{ outputCurrency ? outputCurrency.toUpperCase() : "USDT" }}
            </p>
            <p>≈ $ {{ (todayProfitValue * 1).toFixed(4) }}</p>
            <a class="theme-color" @click="goHistory">{{
              $t("message.user.lishi")
            }}</a>
          </div>
          <div>
            <p>{{ $t("message.user.leijishouyi") }}</p>
            <p>
              {{ (aready_profit * 1).toFixed(4) }}
              {{ outputCurrency ? outputCurrency.toUpperCase() : "USDT" }}
            </p>
            <p>≈ $ {{ (areadyProfitValue * 1).toFixed(4) }}</p>
          </div>
          <div>
            <p>{{ $t("message.user.tuoguanzhongdingdan") }}</p>
            <p>{{ order_sum }}</p>
          </div>
        </div>
      </div>
    </div>
    <!-- 列表 -->
    <div class="content-view-box padding-top-bottom30">
      <el-table :data="tableData" style="width: 100%">
        <el-table-column
          prop="date"
          :label="$t('message.user.xiangmumingcheng')"
        >
          <template slot-scope="scope">
            <div class="flex-row-center">
              <!-- <img :src="scope.row.img" alt="picture" width="30px" height="30px"> -->
              <div class="font-size16 margin-left10">
                <div v-if="language == 'zh-CN'">
                  {{ scope.row.name }}
                </div>
                <div v-if="language == 'CN'">
                  {{ scope.row.name_cn }}
                </div>
                <div v-if="language == 'en'">
                  {{ scope.row.name_en }}
                </div>
                <div v-if="language == 'Korean'">
                  {{ scope.row.name_kn }}
                </div>
                <div v-if="language == 'Japanese'">
                  {{ scope.row.name_jn }}
                </div>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="daily_rate" :label="$t('message.user.rishouyi')">
          <template slot-scope="scope">
            <div class="green font-bold font-size16">
              {{ scope.row.daily_rate }} %
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="cycle" :label="$t('message.user.zhouqi')">
          <template slot-scope="scope">
            <div class="font-size16 font-bold">
              {{
                scope.row.cycle != 0
                  ? scope.row.cycle
                  : $t("message.user.wuxianqi")
              }}
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="address" :label="$t('message.user.danbixiane')">
          <template slot-scope="scope">
            <div class="font-size16 font-bold">
              {{ scope.row.investment_min }} - {{ scope.row.investment_max }}
            </div>
          </template>
        </el-table-column>
        <el-table-column :label="$t('message.user.caozuo')">
          <template slot-scope="scope">
            <el-button type="primary" @click="buyBtn(scope.row.id)">{{
              $t("message.user.mairu")
            }}</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <!-- 相关问题 -->
    <div class="content-view-box">
      <div class="font-size26 recharge-question-text">
        {{ $t("message.user.xiangguanwenti") }}
      </div>
      <el-collapse>
        <el-collapse-item :title="'1.' + $t('message.user.chang5')" name="1">
          <div>
            {{ $t("message.user.chang6") }}
          </div>
        </el-collapse-item>
        <el-collapse-item :title="'2.' + $t('message.user.chang7')" name="2">
          <el-table :data="tableData" border>
            <el-table-column
              prop="name"
              :label="$t('message.user.kuangjimingcheng')"
            >
              <template slot-scope="scope">
                <div class="font-size16">
                  <div v-if="language == 'zh-CN'">
                    {{ scope.row.name }}
                  </div>
                  <div v-if="language == 'CN'">
                    {{ scope.row.name_cn }}
                  </div>
                  <div v-if="language == 'en'">
                    {{ scope.row.name_en }}
                  </div>
                  <div v-if="language == 'Korean'">
                    {{ scope.row.name_kn }}
                  </div>
                  <div v-if="language == 'Japanese'">
                    {{ scope.row.name_jn }}
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column
              prop="investment_min"
              :label="$t('message.user.kuangjijine')"
            >
              <template slot-scope="scope">
                <div class="font-size16 font-bold">
                  {{ scope.row.investment_min }} -
                  {{ scope.row.investment_max }}
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="cycle" :label="$t('message.user.zhouqi')">
              <template slot-scope="scope">
                <div class="font-size16 font-bold">
                  {{
                    scope.row.cycle != 0
                      ? scope.row.cycle
                      : $t("message.user.wuxianqi")
                  }}
                </div>
              </template>
            </el-table-column>
            <el-table-column
              prop="daily_rate"
              :label="$t('message.user.rishouyi')"
            >
              <template slot-scope="scope">
                <div class="font-bold font-size16">
                  {{ scope.row.daily_rate }} %
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-collapse-item>
        <el-collapse-item :title="'3.' + $t('message.user.chang7')" name="3">
          <div class="margin-bottom20">
            {{ $t("message.user.chang8") }}
          </div>
          <el-table :data="textData" border>
            <el-table-column
              prop="recommend"
              :label="$t('message.user.tuijianyonghu')"
            >
            </el-table-column>
            <el-table-column prop="revenue" :label="$t('message.user.chang9')">
            </el-table-column>
            <el-table-column
              prop="subscribe"
              :label="$t('message.user.chang10')"
            >
            </el-table-column>
          </el-table>
        </el-collapse-item>
      </el-collapse>
    </div>
    <!-- 购买弹窗 -->
    <fund-buy
      v-if="buyCurrency"
      :iproduceId="showProductId"
      :type="typeName"
      :buyCurrency="buyCurrency"
      ref="panelShow"
    ></fund-buy>
  </div>
</template>

<script>
import FundBuy from "./FundBuy.vue";
export default {
  components: { FundBuy },
  data() {
    return {
      language: "zh-CN",
      tableData: [],
      amount_sum: "",
      amountSumValue: "",
      today_profit: "",
      todayProfitValue: "",
      aready_profit: "",
      areadyProfitValue: "",
      order_sum: "",
      showProductId: "",
      typeName: "mine",
      outputCurrency: "",
      buyCurrency: "",
      textData: [
        {
          recommend: this.$t("message.user.yijiyonghu"),
          revenue: "20%",
          subscribe: "5%",
        },
        {
          recommend: this.$t("message.user.erjiyonghu"),
          revenue: "10%",
          subscribe: "3%",
        },
        {
          recommend: this.$t("message.user.sanjiyonghu"),
          revenue: "5%",
          subscribe: "1%",
        },
      ],
    };
  },
  mounted() {
    if (localStorage.getItem("localLan") == "en") {
      this.language = "en";
    }
    if (localStorage.getItem("localLan") == "cht") {
      this.language = "CN";
    }
    this.getlist();
    this.getIncome();
  },
  methods: {
    goAccounts() {
      this.$router.push({
        path: "/wallet/financialAccounts",
        query: {
          type: 1,
        },
      });
    },
    goHistory() {
      this.$router.push({
        path: "/order/financialHistory",
        query: {
          type: "miner",
        },
      });
    },
    getlist() {
      this.$fetch("api/miner!list.action").then((res) => {
        this.tableData = res.data;
      });
    },
    //理财收益统计
    getIncome() {
      this.$fetch("api/minerOrder!listSum.action").then((res) => {
        this.amount_sum = res.data.amount_sum;
        this.amountSumValue = res.data.amountSumValue;
        this.today_profit = res.data.today_profit;
        this.todayProfitValue = res.data.todayProfitValue;
        this.aready_profit = res.data.aready_profit;
        this.areadyProfitValue = res.data.areadyProfitValue;
        this.order_sum = res.data.order_sum;
        this.outputCurrency = res.data.outputCurrency;
        this.buyCurrency = res.data.buyCurrency || "usdt";
      });
    },
    //买入
    buyBtn(id) {
      if (this.$store.state.token == "") {
        this.$router.push("/login");
      } else {
        this.$refs.panelShow.show();
        this.showProductId = id;
      }
    },
  },
};
</script>

<style scoped>
@import url(./wealth.css);
.el-table >>> .el-table thead {
  font-size: 15px !important;
}
/* .en-btn-style{
    position: relative;
    top:30px;
} */
</style>
