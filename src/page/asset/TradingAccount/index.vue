<template>
  <div class="w-full px-32">
    <div class="w-full flex gap-8 mt-5">
      <div class="w-2/3 flex flex-col gap-10">
        <TotalAssetValuation />
      </div>
      <div class="w-1/3 flex flex-col gap-8">
        <RecentTransaction />
      </div>
    </div>
  </div>
</template>
<script>
import TotalAssetValuation from "./totalAssetValuation";
import RecentTransaction from "./recentTransaction";
export default {
  name: "TradingAccount",
  data() {
    return {};
  },
  components: {
    TotalAssetValuation,
    RecentTransaction,
  },
};
</script>
