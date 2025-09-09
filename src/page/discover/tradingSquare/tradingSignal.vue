<template>
  <div>
    <div class="px-[150px] py-[40px] bg-black">
      <div class="flex gap-[10px] text-[20px]">
        <span class="text-white">{{
          $t("message.discover.strategyTrading")
        }}</span>
        <span class="text-[#929292]">&gt;</span>
        <span class="text-[#929292]">{{
          $t("message.discover.tradingSignal")
        }}</span>
      </div>
      <div class="flex justify-between mt-[30px]">
        <div>
          <p class="text-[40px] font-[500] text-white">[AM] Occultation</p>
          <div class="flex gap-[10px] mt-[10px]">
            <span class="rounded-[5px] bg-[#B9F547] px-[10px] py-[5px]"
              >分润 20%</span
            >
            <div
              class="rounded-[5px] bg-[#929292] flex gap-[5px] text-white text-[16px] py-[5px] px-[10px] items-center"
            >
              <i class="el-icon-user"></i>
              42153
            </div>
          </div>
          <div class="flex gap-[16px] mt-[30px]">
            <div class="w-[40px] h-[40px] rounded-full bg-white"></div>
            <span class="text-[24px] text-white">未来可期123</span>
          </div>
        </div>
        <div class="mt-[20px]">
          <el-button>
            {{ $t("message.discover.share") }}
          </el-button>
        </div>
      </div>
    </div>
    <div class="px-[170px] py-[60px] flex justify-between gap-[36px]">
      <div class="w-[60%] flex flex-col gap-[55px]">
        <div
          class="border-[1px] border-[#f3f3f3] rounded-[20px] py-[34px] px-[37px]"
        >
          <div class="flex justify-between">
            <span class="text-[30px] font-[500]">
              {{ $t("message.discover.signalIntroduction") }}
            </span>
            <span class="text-[18px] font-[500]">展开</span>
          </div>
          <div class="mt-[20px] text[18px] text-[#929292]">
            <p>
              概览: 4货币对 (BTC，ETH，XRP，DOGE) I5倍-25倍I1,000 USDT
              I风险:中等
            </p>
            <p class="mt-[20px]">
              1.概述:通过人工智能，我们分析过去的市场数据，识别具体模式，预测上升趋势，分析最佳投资市场条
              件。人工智能的学习能力和快速的处理速度提供了高性能和稳定性。...
            </p>
            <p class="mt-[20px]">2. 流程：数据采集、AI分析、算法处理、交易</p>
            <p class="mt-[20px]">
              3.设置： -
              订阅者可以设置所需的杠杆（5x~25x）。如果您选择高杠杆，您将不得不承担更多风险。
              - 我们建议您选择所有四个候选者，但您只能选择所需的配对。
            </p>
            <p class="mt-[30px]">
              免责申明：以上内容均由机器翻译，内容仅供参考。
            </p>
          </div>
          <div class="flex gap-[10px] text-[18px] mt-[20px] items-center">
            <i class="el-icon-refresh"></i>
            查看原文
          </div>
        </div>
        <div
          class="border-[1px] border-[#f3f3f3] rounded-[20px] py-[34px] px-[37px]"
        >
          <p class="text-[30px] font-[500]">
            {{ $t("message.discover.signalPerformance") }}
          </p>
          <div class="grid grid-cols-2 gap-[24px] mt-[10px]">
            <div
              class="h-[100px] flex flex-col items-center justify-center gap-[20px] bg-[#F3F3F3] rounded-[10px]"
            >
              <p class="text-[18px] text-[#929292]">订阅者总收益(USDT)</p>
              <p class="text-[26px] text-[#31BD65] font-[500]">+32,014.52</p>
            </div>
            <div
              class="h-[100px] flex flex-col items-center justify-center gap-[20px] bg-[#F3F3F3] rounded-[10px]"
            >
              <p class="text-[18px] text-[#929292]">订阅资金规模(USDT)</p>
              <p class="text-[26px] text-black font-[500]">956,909.86</p>
            </div>
            <div
              class="h-[100px] flex flex-col items-center justify-center gap-[20px] bg-[#F3F3F3] rounded-[10px]"
            >
              <p class="text-[18px] text-[#929292]">订阅者胜率</p>
              <p class="text-[26px] text-black font-[500]">68.34%</p>
            </div>
            <div
              class="h-[100px] flex flex-col items-center justify-center gap-[20px] bg-[#F3F3F3] rounded-[10px]"
            >
              <p class="text-[18px] text-[#929292]">7 日内触发次数</p>
              <p class="text-[26px] text-black font-[500]">120</p>
            </div>
          </div>
        </div>
        <div
          class="border-[1px] border-[#f3f3f3] rounded-[20px] py-[34px] px-[37px] flex flex-col gap-[24px]"
        >
          <div class="flex justify-between items-center">
            <p class="text-[30px] font-[500]">
              {{ $t("message.discover.yieldPerformance") }}
            </p>
            <el-select class="w-[100px]" v-model="value" placeholder="请选择">
              <el-option
                v-for="item in periodOptions"
                :key="item.period"
                :label="item.label"
                :value="item.period"
              />
            </el-select>
          </div>
          <div
            class="w-full border-[1px] border-[#f3f3f3] rounded-[10px] p-[28px] flex justify-between items-center"
          >
            <div>
              <p class="text-[18px] text-[#929292]">30 日回测年化收益率</p>
              <p class="text-[36px]/[50px] text-[#31BD65] font-[500]">
                +570.14%
              </p>
            </div>
            <div class="flex flex-col items-end">
              <p class="text-[18px]/[25px] text-[#929292]">支持的交易对</p>
              <div class="flex">
                <img
                  v-for="(item, index) in 3"
                  :key="index"
                  src="/images/sol.svg"
                  alt=""
                  class="w-[25px] h-[25px]"
                />
                <div
                  class="h-[25px] rounded-[25px] bg-[#f3f3f3] flex items-center justify-center text-[20px] text-black px-[10px]"
                >
                  <img
                    src="/images/icons/money.svg"
                    alt=""
                    class="w-[11px] h-[14px]"
                  />
                  <span>+1</span>
                  <i class="el-icon-arrow-right"></i>
                </div>
              </div>
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th
                  class="text-[18px]/[25px] text-[#929292] font-[400] text-left"
                >
                  {{ $t("message.discover.tradingVariety") }}
                </th>
                <th class="text-[18px]/[25px] text-[#929292] font-[400]">
                  {{ $t("message.discover.backtestingYearlyYield") }}
                </th>
                <th
                  class="text-[18px]/[25px] text-[#929292] font-[400] text-right"
                >
                  {{ $t("message.discover.maximumRecession") }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in 4" :key="item" class="h-[91px]">
                <td>
                  <div class="flex items-center gap-[10px]">
                    <img
                      src="/images/eth.png"
                      alt=""
                      class="w-[38px] h-[38px]"
                    />
                    <span class="text-[20px] font-[500]">DOGEUSDT 永续</span>
                  </div>
                </td>
                <td class="text-[#31BD65] text-[20px] font-[500] text-center">
                  +879.88%
                </td>
                <td class="text-[#000000] text-[20px] font-[500] text-right">
                  4.56%
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div
          class="border-[1px] border-[#f3f3f3] rounded-[20px] py-[34px] px-[37px] flex flex-col gap-[24px]"
        >
          <div class="flex justify-between items-center">
            <p class="text-[30px] font-[500]">
              {{ $t("message.discover.signalTriggerDetails") }}
            </p>
            <span class="text-[18px] text-[#929292]">·延迟 24 小时展示</span>
          </div>
          <table>
            <thead>
              <tr>
                <th
                  class="text-[18px]/[25px] text-[#929292] font-[400] text-left"
                >
                  {{ $t("message.discover.tradingVariety") }}
                </th>
                <th class="text-[18px]/[25px] text-[#929292] font-[400]">
                  {{ $t("message.discover.backtestingYearlyYield") }}
                </th>
                <th class="text-[18px]/[25px] text-[#929292] font-[400]">
                  {{ $t("message.discover.singleOrderSize") }}
                </th>
                <th
                  class="text-[18px]/[25px] text-[#929292] font-[400] text-right"
                >
                  {{ $t("message.discover.operation") }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in 8" :key="item" class="h-[92px]">
                <td>
                  <div class="flex flex-col gap-[5px]">
                    <span class="text-[20px] font-[500]">XRPUSDT 永续</span>
                    <span class="text-[18px] text-[#929292]"
                      >2025/03/17 16:00:00
                    </span>
                  </div>
                </td>
                <td class="text-center">
                  <span class="text-[20px] font-[500]">仓位离场</span>
                </td>
                <td class="text-center">
                  <span class="text-[20px] text-[#000000] font-[500]"
                    >100.00%</span
                  >
                </td>
                <td class="text-right">
                  <span class="text-[20px] text-[#000000] font-[500]">{{
                    $t("message.discover.positionLeave")
                  }}</span>
                </td>
              </tr>
            </tbody>
          </table>
          <div class="flex justify-center">
            <el-pagination
              background
              layout="prev, pager, next"
              :total="1000"
            />
          </div>
        </div>
        <div
          class="border-[1px] border-[#f3f3f3] rounded-[20px] py-[34px] px-[37px] flex flex-col gap-[24px]"
        >
          <p class="text-[30px] font-[500]">
            {{ $t("message.discover.whatIsSignalStrategy") }}
          </p>
          <div class="flex gap-[29px]">
            <img src="/images/explain.png" alt="" class="w-[330px] h-[200px]" />
            <div class="flex flex-col gap-[18px]">
              <p class="text-[18px] text-[#929292] font-[500]">
                信号策略是一种基于市场数据和技术指标的交易策略，通
                过利用预定的信号或指示，自动帮助交易者在金融市场中
                做出交易决策。这些信号可以是技术指标的特定组合，价
                格运动的转折点，或者由其他市场分析工具生成的信号。
              </p>
              <div class="text-[18px] font-[500] flex items-center">
                查看步骤教程(图文版)
                <i class="el-icon-arrow-right"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="w-[40%]">
        <div
          class="rounded-[20px] border-[1px] border-[#f3f3f3] p-[35px] flex flex-col gap-[21px]"
        >
          <div class="flex justify-between items-center">
            <span
              class="w-[26px] h-[26px] bg-black text-white flex items-center justify-center rounded-full"
              >1</span
            >
            <span
              class="w-[26px] h-[26px] bg-white text-black border-[1px] border-[#f3f3f3] rounded-full flex items-center justify-center"
              >2</span
            >
          </div>
          <p class="text-[24px]/[34px] font-[500]">
            {{ $t("message.discover.selectYourSubscriptionMode") }}
          </p>
          <div
            class="border-[1px] border-black rounded-[10px] p-[20px] flex flex-col gap-[10px]"
          >
            <div class="flex gap-[15px] text-[20px] items-center">
              <i class="el-icon-success"></i>
              <span>{{ $t("message.discover.profitSharing") }}</span>
            </div>
            <p class="pl-[38px] text-[18px] text-[#929292]">
              {{ $t("message.discover.subscriptionModeText") }}
            </p>
          </div>
          <div class="flex justify-between text-[20px]">
            <span>{{ $t("message.discover.subscriptionValidity") }}</span>
            <span>{{ $t("message.discover.longTerm") }}</span>
          </div>
          <div class="flex items-center">
            <el-checkbox>
              <span
                >{{ $t("message.discover.iAgree") }}
                <a href="" class="text-[#4285f4]">
                  {{
                    $t("message.discover.strategySignalTradingUserAgreement")
                  }}
                </a></span
              >
            </el-checkbox>
          </div>
          <el-button class="w-full h-[62px] text-[16px] font-[500]">{{
            $t("message.discover.subscribeSignal")
          }}</el-button>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "tradingSignal",
  data() {
    return {
      value: "thirty",
      periodOptions: [
        {
          period: "thirty",
          label: "30 日",
        },
        {
          period: "fifteen",
          label: "15 日",
        },
      ],
    };
  },
};
</script>
<style>
.el-button {
  background-color: black;
  color: #fff;
  border-radius: 50px;
}
.el-pagination.is-background .el-pager li {
  border-radius: 20px;
  background-color: transparent;
  color: black;
}
.el-pagination.is-background .el-pager li:hover {
  background-color: black;
}
.el-pagination.is-background .btn-next {
  background-color: transparent;
  color: black;
}
.el-pagination.is-background .btn-prev {
  background-color: transparent;
  color: black;
}
</style>
