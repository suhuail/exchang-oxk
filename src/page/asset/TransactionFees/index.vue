<template>
  <div class="w-full">
    <div class="w-full gap-8 mt-12 px-32">
      <div class="w-full grid grid-cols-4 gap-3">
        <LevelInfoPanel />
        <VipInfoPanel />
      </div>
    </div>
    <CurrentUpgrade />
    <FeeDetails />
  </div>
</template>
<script>
import LevelInfoPanel from "./levelInfoPanel";
import VipInfoPanel from "./vipInfoPanel";
import CurrentUpgrade from "./currentUpgrade";
import FeeDetails from "./feeDetails";
export default {
  name: "TransactionFees",
  data() {
    return {};
  },
  components: {
    LevelInfoPanel,
    VipInfoPanel,
    CurrentUpgrade,
    FeeDetails,
  },
};
</script>
