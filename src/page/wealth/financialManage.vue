<!-- (基金)理财页面 -->
<template>
  <div>
    <div class="financial-background">
      <div class="wealth-header content-view-box">
        <div class="wealth-left">
          <h3 class="theme-color" style="line-height: 40px">
            {{ TITLE }}{{ $t("message.user.licai") }}
          </h3>
          <p style="padding-top: 10px">{{ $t("message.user.chang1") }}</p>
        </div>
        <div class="wealth-right">
          <div>
            <p>{{ $t("message.user.dingdanzonge") }}</p>
            <p>{{ amount_sum }} USDT</p>
            <p>≈ $ {{ amount_sum }}</p>
            <a class="theme-color" @click="goAccounts">{{
              $t("message.user.zhanghu")
            }}</a>
          </div>
          <div>
            <p>{{ $t("message.user.rishouyi") }}</p>
            <p>{{ today_profit }} USDT</p>
            <p>≈ $ {{ today_profit }}</p>
            <a class="theme-color" @click="goHistory">{{
              $t("message.user.lishi")
            }}</a>
          </div>
          <div>
            <p>{{ $t("message.user.leijishouyi") }}</p>
            <p>{{ aready_profit }} USDT</p>
            <p>≈ $ {{ aready_profit }}</p>
          </div>
          <div>
            <p>{{ $t("message.user.tuoguanzhongdingdan") }}</p>
            <p>{{ order_sum }}</p>
          </div>
        </div>
      </div>
    </div>
    <!-- 理财列表 -->
    <div class="content-view-box padding-top-bottom30">
      <el-table :data="tableData" style="width: 100%">
        <el-table-column
          prop="date"
          :label="$t('message.user.xiangmumingcheng')"
        >
          <template slot-scope="scope">
            <div class="flex-row-center">
              <img
                src="../../assets/newImages/home/logo.png"
                alt="picture"
                width="30px"
                height="30px"
              />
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
        <el-table-column
          prop="daily_rate"
          :label="$t('message.user.rishouyilv')"
        >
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
        <el-table-column
          prop="investment_min"
          :label="$t('message.user.danbixiane')"
        >
          <template slot-scope="scope">
            <div class="font-size16 font-bold">
              {{ scope.row.investment_min }} - {{ scope.row.investment_max }}
            </div>
          </template>
        </el-table-column>
        <el-table-column :label="$t('message.home.caozuo')">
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
        <el-collapse-item :title="$t('message.user.chang2')" name="1">
          <div>
            {{ $t("message.user.chang11") }}
          </div>
        </el-collapse-item>
        <el-collapse-item :title="$t('message.user.shouyijisuan')" name="2">
          <div>
            {{ $t("message.user.chang12") }}
          </div>
        </el-collapse-item>
        <el-collapse-item :title="$t('message.user.guanyuweiyuejin')" name="3">
          <div>
            {{ $t("message.user.chang13") }}
          </div>
        </el-collapse-item>
      </el-collapse>
    </div>
    <!-- 购买弹窗 -->
    <fund-buy
      v-if="buyCurrency"
      :iproduceId="showProductId"
      :buyCurrency="buyCurrency"
      :type="typeName"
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
      today_profit: "",
      aready_profit: "",
      order_sum: "",
      showProductId: "",
      typeName: "financial",
      outputCurrency: "",
      buyCurrency: "",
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
          type: 0,
        },
      });
    },
    goHistory() {
      this.$router.push({
        path: "/order/financialHistory",
        query: {
          type: "financial",
        },
      });
    },
    getlist() {
      this.$fetch("api/finance!list.action").then((res) => {
        this.tableData = res.data;
      });
    },
    //理财收益统计
    getIncome() {
      this.$fetch("api/financeOrder!listSum.action").then((res) => {
        this.amount_sum = res.data.amount_sum;
        this.today_profit = res.data.today_profit;
        this.aready_profit = res.data.aready_profit;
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
</style>
