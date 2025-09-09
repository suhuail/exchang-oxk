<!-- components/SocialLoginForm.vue -->
<template>
  <div class="w-full">
    <div class="flex items-center my-4">
      <hr class="flex-grow border-t border-mutedblack" />
      <span class="mx-10 text-mutedblack whitespace-nowrap">或使用其他方式</span>
      <hr class="flex-grow border-t border-mutedblack" />
    </div>
    <div class="w-full flex items-center justify-between px-12">
      <SocialLoginButton
        v-for="(item, index) in socialLogins"
        :key="index"
        :icon-src="item.icon"
        :label="item.label"
      />
    </div>
  </div>
</template>

<script>
import SocialLoginButton from "./SocialLoginButton";
export default {
  name: "SocialLoginForm",
  data() {
    return {
      socialLogins: [
        {
          icon: require("@/assets/images/account/google.png"),
          label: "Google",
        },
        {
          icon: require("@/assets/images/account/apple.png"),
          label: "Apple",
        },
        {
          icon: require("@/assets/images/account/telegram.png"),
          label: "Telegram",
        },
        {
          icon: require("@/assets/images/account/okx.png"),
          label: "Web3 钱包",
        },
      ],
    };
  },
  components: {
    SocialLoginButton,
  },
};
</script>
