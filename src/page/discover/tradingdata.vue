<template>
  <div>
    <div class="flex gap-[15px]">
      <el-select v-model="value" placeholder="请选择">
        <el-option
          v-for="item in options"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        >
          <template>
            <div class="flex items-center gap-[5px]">
              <img
                src="/images/icons/btc.svg"
                alt=""
                class="w-[20px] h-[20px]"
              />
              <p>{{ item.label }}</p>
            </div>
          </template>
        </el-option>
      </el-select>
      <div>
        <el-button type="primary" class="bg-[#fff] text-[#000]">{{
          $t("message.discover.all")
        }}</el-button>
        <el-button type="default">{{
          $t("message.discover.spotData")
        }}</el-button>
      </div>
    </div>
    <div class="mt-[20px] flex justify-between gap-[10px] flex-wrap">
      <chartList title="USDT&USDC 场外溢价">
        <template #chart>
          <stackedLineChart />
        </template>
      </chartList>
      <chartList title="BTC 合约主动买卖量">
        <template #chart>
          <barChart />
        </template>
      </chartList>
      <chartList title="BTC 合约基差">
        <template #chart>
          <barLineChart />
        </template>
      </chartList>
      <chartList title="看涨看跌持仓量及成交量(按到期日分)">
        <template #chart>
          <twoBarLineChart />
        </template>
      </chartList>
      <chartList title="看涨看跌主动买卖量">
        <template #chart>
          <donutChart />
        </template>
      </chartList>
      <chartList title="订单成交热力图">
        <template #chart>
          <scatterChart />
        </template>
      </chartList>
    </div>
  </div>
</template>
<script>
import stackedLineChart from "../../components/stackedLineChart.vue";
import barChart from "../../components/barChart.vue";
import chartList from "../../components/chartList.vue";
import barLineChart from "../../components/barLineChart.vue";
import twoBarLineChart from "../../components/twoBarLineChart.vue";
import donutChart from "../../components/donutChart.vue";
import scatterChart from "../../components/scatterChart.vue";
export default {
  components: {
    stackedLineChart,
    barChart,
    chartList,
    barLineChart,
    twoBarLineChart,
    donutChart,
    scatterChart,
  },
  data() {
    return {
      value: "btc",
      options: [
        {
          value: "btc",
          label: "BTC",
        },
        {
          value: "usdt",
          label: "USDT",
        },
        {
          value: "eth",
          label: "ETH",
        },
      ],
      period: 1,
    };
  },
  methods: {
    handleClickPeriod(period) {
      this.period = period;
    },
  },
  name: "tradingdata",
};
</script>
