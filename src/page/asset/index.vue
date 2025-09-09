<template>
  <div class="w-full pb-36">
    <AssetsTab
      v-model="activeTab"
      :tabs="tabs"
    />
    <div class="tab-content">
      <component :is="tabComponent" />
    </div>
  </div>
</template>
<script>
import AssetsTab from "./AssetsTab";
// Import your tab content components
import OverviewPanel from './OverviewPanel';
import FundAccount from './FundAccount';
import FinancialAccount from './FinancialAccount';
import TradingAccount from './TradingAccount';
import AssetAnalysis from './AssetAnalysis';
import OrderCenter from './OrderCenter';
import TransactionFees from './TransactionFees'
import AccountStatement from './AccountStatement';
import CertificationReport from './CertificationReport';
// ...import other tab pages

export default {
  components: { 
    AssetsTab, 
    OverviewPanel, 
    FundAccount,
    FinancialAccount,
    TradingAccount,
    AssetAnalysis,
    OrderCenter,
    TransactionFees,
    AccountStatement,
    CertificationReport
  },
  data() {
    return {
      activeTab: "overview",
      tabDefs: [
        { name: "overview", labelKey: "message.asset.overview.title" },
        { name: "fund", labelKey: "message.asset.fund.title" },
        { name: "trading", labelKey: "message.asset.trading.title" },
        { name: "financial", labelKey: "message.asset.financial.title" },
        { name: "analysis", labelKey: "message.asset.analysis.title"},
        { name: "order", labelKey: "message.asset.order.title"},
        { name: "fees", labelKey: "message.asset.fees.title"},
        { name: "statement", labelKey: "message.asset.statement.title"},
        { name: "report", labelKey: "message.asset.report.title"},
        // ...other tabs
      ],
    };
  },
  created() {
    // Get tab from URL query (e.g., ?tab=trading)
    const tabFromUrl = this.$route && this.$route.query && this.$route.query.tab;
    const validTabs = this.tabDefs.map(tab => tab.name);
    if (tabFromUrl && validTabs.includes(tabFromUrl)) {
      this.activeTab = tabFromUrl;
    }
  },
  watch: {
    activeTab(newTab) {
      // Update the URL query when tab changes
      if (this.$route && this.$route.query && this.$route.query.tab !== newTab) {
        this.$router.replace({
          query: Object.assign({}, this.$route.query, { tab: newTab })
        });
      }
    }
  },
  computed: {
    tabs() {
      // Map tabDefs to tabs with translated labels
      return this.tabDefs.map(tab => ({
        name: tab.name,
        label: this.$t(tab.labelKey)
      }));
    },
    tabComponent() {
      console.log("activeTab ==>", this.activeTab);
      switch (this.activeTab) {
        case "overview": return "OverviewPanel";
        case "fund": return "FundAccount";
        case "trading": return "TradingAccount";
        case "financial": return "FinancialAccount";
        case "analysis": return "AssetAnalysis";
        case "order": return "OrderCenter";
        case "fees": return "TransactionFees";
        case "statement": return "AccountStatement";
        case "report": return "CertificationReport";
        // ...other cases
        default: 
          return "OverviewPanel";
      }
    },
  },
};
</script>
