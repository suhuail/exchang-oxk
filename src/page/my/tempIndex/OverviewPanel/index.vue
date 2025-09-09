<template>
  <div class="w-full px-32">
    <div class="w-full flex flex-col justify-between">
      <PersonalInfo />
      <div class="w-full flex gap-9 mt-20">
        <div class="w-2/3">
          <TotalAssetValuation />
          <MarketCondition />
        </div>
        <div class="w-1/3 flex flex-col gap-8">
          <RedEnvelope />
          <Announcement />
          <DownloadApp />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import PersonalInfo from "./personalInfo";
import TotalAssetValuation from "./totalAssetValuation";
import MarketCondition from "./marketCondition";
import RedEnvelope from "./redEnvelope";
import Announcement from "./announcement";
import DownloadApp from "./downloadApp";
export default {
  name: "OverviewPanel",
  data() {
    return {};
  },
  components: {
    PersonalInfo,
    TotalAssetValuation,
    MarketCondition,
    RedEnvelope,
    Announcement,
    DownloadApp,
  },
};
</script>
