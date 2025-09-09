<template>
  <div class="w-full flex flex-col p-8">
    <div class="flex flex-col md:flex-row gap-8">
      <div class="md:w-2/3 w-full">
        <CustomCalendar />
      </div>
      <div class="md:w-1/3 w-full">
        <div class="flex flex-row md:flex-col justify-between gap-4">
          <div class="flex flex-col w-full border rounded p-4 md:p-8">
            <span class="text-lg">{{ $t('message.asset.analysis.totalPNL') }}</span>
            <span>--</span>
          </div>
          <div class="flex flex-col w-full border rounded p-4 md:p-8">
            <span class="text-lg">{{ $t('message.asset.analysis.totalPNLPercent') }}</span>
            <span>--</span>
          </div>
          <div class="flex flex-row w-full border rounded p-4 md:p-8 gap-4">
            <div class="flex flex-col">
              <span class="text-lg">{{ $t('message.asset.analysis.winRate') }}</span>
              <span>--</span>
            </div>
            <div class="flex flex-col">
              <span class="text-lg">{{ $t('message.asset.analysis.lossRate') }}</span>
              <span>--</span>
            </div>
          </div>
          <div class="flex flex-col w-full border rounded p-4 md:p-8">
            <span class="text-lg">{{ $t('message.asset.analysis.historicalRiskRewardRate') }}</span>
            <span>--</span>
          </div>
        </div>
      </div>
    </div>
    <div class="mt-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-lg text-gray-700">
      <!-- 盈亏 -->
      <div>
        <div class="font-bold mb-2">{{ $t('message.asset.analysis.PNL') }}</div>
        <div class="flex flex-col gap-1">
          <div class="flex justify-between"><span>{{ $t('message.asset.analysis.totalPNL') }}</span><span>--</span></div>
          <div class="flex justify-between"><span>{{ $t('message.asset.analysis.totalProfit') }}</span><span>--</span></div>
          <div class="flex justify-between"><span>{{ $t('message.asset.analysis.totalLoss') }}</span><span>--</span></div>
        </div>
      </div>
      <!-- 平均盈亏 -->
      <div>
        <div class="font-bold mb-2">{{ $t('message.asset.analysis.averagePNL') }}</div>
        <div class="flex flex-col gap-1">
          <div class="flex justify-between"><span>{{ $t('message.asset.analysis.averageProfit') }}</span><span>--</span></div>
          <div class="flex justify-between"><span>{{ $t('message.asset.analysis.averageLoss') }}</span><span>--</span></div>
          <div class="flex justify-between"><span>{{ $t('message.asset.analysis.averagePNL') }}</span><span>--</span></div>
        </div>
      </div>
      <!-- 平均盈亏比/盈亏率 -->
      <div>
        <div class="font-bold mb-2">{{ $t('message.asset.analysis.averagePNLRate') }}</div>
        <div class="flex flex-col gap-1">
          <div class="flex justify-between"><span>{{ $t('message.asset.analysis.averagePNLRate') }}</span><span>--</span></div>
          <div class="flex justify-between"><span>{{ $t('message.asset.analysis.averageProfitRate') }}</span><span>--</span></div>
          <div class="flex justify-between"><span>{{ $t('message.asset.analysis.averageLossRate') }}</span><span>--</span></div>
        </div>
      </div>
      <!-- 胜负分析 -->
      <div>
        <div class="font-bold mb-2">{{ $t('message.asset.analysis.winLossAnalysis') }}</div>
        <div class="flex flex-col gap-1">
          <div class="flex justify-between"><span>{{ $t('message.asset.analysis.averageProfitPeriod') }}</span><span>--</span></div>
          <div class="flex justify-between"><span>{{ $t('message.asset.analysis.averageLossPeriod') }}</span><span>--</span></div>
        </div>
      </div>
      <!-- 统计 -->
      <div>
        <div class="font-bold mb-2">{{ $t('message.asset.analysis.stats') }}</div>
        <div class="flex flex-col gap-1">
          <div class="flex justify-between"><span>{{ $t('message.asset.analysis.averageHoldingPeriod') }}</span><span>--</span></div>
          <div class="flex justify-between"><span>{{ $t('message.asset.analysis.averageHoldingProfitPeriod') }}</span><span>--</span></div>
          <div class="flex justify-between"><span>{{ $t('message.asset.analysis.averageHoldingLossPeriod') }}</span><span>--</span></div>
        </div>
      </div>
      <!-- 数量 -->
      <div>
        <div class="font-bold mb-2">{{ $t('message.asset.analysis.totalOrders') }}</div>
        <div class="flex flex-col gap-1">
          <div class="flex justify-between"><span>{{ $t('message.asset.analysis.totalOrders') }}</span><span>--</span></div>
          <div class="flex justify-between"><span>{{ $t('message.asset.analysis.winOrders') }}</span><span>--</span></div>
          <div class="flex justify-between"><span>{{ $t('message.asset.analysis.lossOrders') }}</span><span>--</span></div>
          <div class="flex justify-between"><span>{{ $t('message.asset.analysis.maxWinLossOrders') }}</span><span>--</span></div>
        </div>
      </div>
      <!-- 盈亏周期 -->
      <div>
        <div class="font-bold mb-2">{{ $t('message.asset.analysis.PNLCycle') }}</div>
        <div class="flex flex-col gap-1">
          <div class="flex justify-between"><span>{{ $t('message.asset.analysis.minProfitCycle') }}</span><span>--</span></div>
          <div class="flex justify-between"><span>{{ $t('message.asset.analysis.maxProfitCycle') }}</span><span>--</span></div>
          <div class="flex justify-between"><span>{{ $t('message.asset.analysis.averageProfitCycle') }}</span><span>--</span></div>
        </div>
      </div>
    </div>
    <!-- No Data Table Section -->
    <div class="w-full mt-10 border rounded-lg bg-white overflow-x-auto">
      <table class="min-w-full text-center">
        <thead>
          <tr class="text-gray-500 text-sm">
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.analysis.name') }}</th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.analysis.totalPNL') }} <span class="align-middle">⇅</span></th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.analysis.longPNL') }} <span class="align-middle">⇅</span></th>
            <th class="py-4 px-2 font-normal">{{ $t('message.asset.analysis.shortPNL') }} <span class="align-middle">⇅</span></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colspan="4" class="py-12">
              <div class="flex flex-col items-center justify-center">
                <!-- Placeholder for icon -->
                <img src="@/assets/images/asset/nodata.svg" alt="No transaction" class="w-24 h-24" />
                <div class="text-lg font-semibold text-gray-700 mb-1">{{ $t('message.asset.analysis.noData') }}</div>
                <div class="text-gray-400 mb-4 text-sm">{{ $t('message.asset.analysis.noDataDescription') }}</div>
                <button class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">{{ $t('message.asset.analysis.goTrading') }}</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import CustomCalendar from '../../../components/customCalendar.vue';

export default {
  name: "CustomAnalysisTab",
  data() {
    return {};
  },
  components: {
    CustomCalendar
  },
};
</script>