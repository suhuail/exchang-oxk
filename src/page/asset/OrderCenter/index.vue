<template>
  <div class="w-full px-32">
    <el-tabs v-model="activeTab" class="mb-6 border-none">
      <el-tab-pane :label="$t('message.asset.order.currentOrder')" name="currentOrder"></el-tab-pane>
      <el-tab-pane :label="$t('message.asset.order.historyOrder')" name="historyOrder"></el-tab-pane>
      <el-tab-pane :label="$t('message.asset.order.positionHistory')" name="positionHistory"></el-tab-pane>
      <el-tab-pane :label="$t('message.asset.order.tradingStatement')" name="tradingStatement"></el-tab-pane>
      <el-tab-pane :label="$t('message.asset.order.strategy')" name="strategy"></el-tab-pane>
      <el-tab-pane :label="$t('message.asset.order.loanData')" name="loanData"></el-tab-pane>
      <el-tab-pane :label="$t('message.asset.order.fundStatement')" name="fundStatement"></el-tab-pane>
    </el-tabs>
    <div>
      <CurrentOrder v-if="activeTab === 'currentOrder'" />
      <HistoryOrder v-if="activeTab === 'historyOrder'" />
      <PositionHistory v-if="activeTab === 'positionHistory'" />
      <TradingStatement v-if="activeTab === 'tradingStatement'" />
      <Strategy v-if="activeTab === 'strategy'" />
      <LoanData v-if="activeTab === 'loanData'" />
      <FundStatement v-if="activeTab === 'fundStatement'" />
    </div>
  </div>
</template>
<script>
import CurrentOrder from './currentOrder.vue';
import FundStatement from './fundStatement.vue';
import HistoryOrder from './historyOrder.vue';
import LoanData from './loanData.vue';
import PositionHistory from './positionHistory.vue';
import Strategy from './strategy.vue';
import TradingStatement from './tradingStatement.vue';

export default {
  name: "OrderCenter",
  data() {
    return {
      activeTab: "currentOrder"
    };
  },
  components: {
    CurrentOrder,
    HistoryOrder,
    PositionHistory,
    TradingStatement,
    Strategy,
    LoanData,
    FundStatement
  },
};
</script>
