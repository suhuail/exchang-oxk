<template>
  <div class="w-full pb-36">
    <TabPanel />
    <ThirdPartyAuthentication />
  </div>
</template>
<script>
import TabPanel from "./TabPanel";
import ThirdPartyAuthentication from "./ThirdPartyAuthentication";
export default {
  name: "main",
  data() {},
  components: {
    TabPanel,
    ThirdPartyAuthentication,
  },
};
</script>
