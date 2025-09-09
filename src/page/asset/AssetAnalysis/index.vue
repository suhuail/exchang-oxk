<template>
  <div class="w-full px-32">
    <el-tabs v-model="activeTab" class="mb-6 border-none">
      <el-tab-pane :label="$t('message.asset.analysis.title')" name="analysis"></el-tab-pane>
      <el-tab-pane :label="$t('message.asset.analysis.customAnalysis')" name="custom"></el-tab-pane>
    </el-tabs>
    <div>
      <AssetAnalysisTab v-if="activeTab === 'analysis'" />
      <!-- You can replace the following div with your custom component for the second tab -->
      <CustomAnalysisTab v-if="activeTab === 'custom'" />
    </div>
  </div>
</template>
<script>
import AssetAnalysisTab from "./AssetAnalysisTab";
import CustomAnalysisTab from "./CustomAnalysisTab.vue";

export default {
  name: "AssetAnalysis",
  data() {
    return {
      activeTab: "analysis"
    };
  },
  components: {
    AssetAnalysisTab,
    CustomAnalysisTab
  },
};
</script>
