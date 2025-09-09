<template>
  <div class="w-full px-32">
    <div class="w-full p-8">
      <p class="text-[32px] font-bold">安全中心</p>
      <div class="w-full flex flex-col gap-12 mt-14">
        <MissSecurityOption />
        <Verification />
        <AdvancedSetting />
        <AccountManagement />
      </div>
    </div>
  </div>
</template>
<script>
import MissSecurityOption from "./missSecurityOption";
import Verification from "./verification";
import AdvancedSetting from "./advancedSetting";
import AccountManagement from "./accountManagement";
export default {
  name: "SecurityCenter",
  data() {
    return {};
  },
  components: {
    MissSecurityOption,
    Verification,
    AdvancedSetting,
    AccountManagement,
  },
};
</script>
