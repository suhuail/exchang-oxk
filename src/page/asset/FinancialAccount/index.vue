<template>
  <div class="w-full px-32">
    <div class="w-full flex gap-8 mt-5">
      <div class="w-full flex flex-col gap-10">
        <TotalAssetValuation />
        <AutoEarn />
        <RecentTransaction />
      </div>
    </div>
  </div>
</template>
<script>
import TotalAssetValuation from "./totalAssetValuation";
import AutoEarn from "./autoEarn";
import RecentTransaction from "./recentTransaction";
export default {
  name: "FinancialAccount",
  data() {
    return {};
  },
  components: {
    TotalAssetValuation,
    AutoEarn,
    RecentTransaction,
  },
};
</script>
