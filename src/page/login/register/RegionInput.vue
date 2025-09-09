<!-- 登录 -->
<template>
  <div class="flex flex-col w-full md:w-[640px] mt-24">
    <p class="text-black text-[52px] font-[500]">{{ $t('message.login.startYourJourney')}}</p>
    <p class="text-mutedblack text-[21px] mt-2">
      {{ $t('message.login.selectCountryRegion') }}
    </p>
    <div class="flex flex-col mt-10">
      <span class="text-[20px]">{{ $t('message.login.residenceCountryRegion') }}</span>
      <VueCountryIntl v-model="countryCodes" :placeholder="$t('message.login.selectResidence')" />
    </div>
    <div class="mt-2 my-4">
      <div v-if="cuntryCode" class="flex items-center gap-2">
        <input
          type="checkbox"
          class="w-5 h-5 accent-black rounded-[5px] outline-none"
        />
        <div class="flex items-center text-[18px]">
          <span class="text-mutedblack">{{ $t('message.login.agreeTerms') }}</span>
          <a href="#" class="text-[#306D17] underline">{{ $t('message.login.termsOfService') }}</a>
          <span class="text-mutedblack">、</span>
          <a href="#" class="text-[#306D17] underline">{{ $t('message.login.riskDisclosure') }}</a>
          <span class="text-mutedblack">{{ $t('message.login.and') }}</span>
          <a href="#" class="text-[#306D17] underline">{{ $t('message.login.privacyPolicy') }}</a>
        </div>
      </div>
    </div>
    <button class="w-full rounded-full bg-black py-3 text-white" @click="$emit('next')">
      <span class="text-white text-[25px]">{{ $t('message.login.next') }}</span>
    </button>
    <div class="flex justify-center text-[18px] mt-4">
      <span class="text-mutedblack">{{ $t('message.login.alreadyHaveAccount') }}</span>
      <a href="#" class="underline">{{ $t('message.login.denglu') }}</a>
    </div>
  </div>
</template>
<script>
import Axios from "@/api/login/login";
import { mapState } from "vuex";

export default {
  name: "login",
  data() {
    return {
      countryCode: "",
      phoneNumber: "",
      activeTab: 0,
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
          label: this.$t('message.login.web3Wallet'),
        },
      ],
    };
  },
  components: {},
  mounted() {
    //this.init();
  },
  computed: {
    ...mapState({
      cuntryCode: (state) => state.cuntryCode,
    }),
    fullPhoneNumber() {
      return `${this.countryCode} ${this.phoneNumber}`;
    },
  },
  watch: {},
  methods: {
    countrySelectModalShow() {
      this.$refs.selecCoun.isShow();
    },
  },
};
</script>
