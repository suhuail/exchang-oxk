<template>
  <div class="w-full px-32">
    <div class="w-full flex flex-col justify-between">
      <UpdateAlert />
      <div class="w-full flex gap-8 mt-5">
        <div class="w-2/3 flex flex-col gap-10">
          <TotalAssetValuation />
          <AssetDistribution />
        </div>
        <div class="w-1/3 flex flex-col gap-8">
          <DistributedPanel />
          <RecentTransaction />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import UpdateAlert from "./updateAlert";
import TotalAssetValuation from "./totalAssetValuation";
import AssetDistribution from "./assetDistribution";
import DistributedPanel from "./distributedPanel";
import RecentTransaction from "./recentTransaction";
export default {
  name: "OverviewPanel",
  data() {
    return {};
  },
  components: {
    UpdateAlert,
    TotalAssetValuation,
    AssetDistribution,
    DistributedPanel,
    RecentTransaction,
  },
};
</script>
