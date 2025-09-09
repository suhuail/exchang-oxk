<!-- 登录 -->
<template>
  <div class="flex flex-col w-full md:w-[640px] mt-24">
    <p class="text-black text-[52px] font-[500]">{{ $t('message.login.createAccount') }}</p>
    <p class="text-mutedblack text-[21px] mt-2">
      {{ $t('message.login.enterEmailRegion') }}
    </p>
    <div class="flex flex-col gap-10 mt-10">
      <div>
        <span class="text-[20px]">{{ $t('message.login.youxiang') }}</span>
        <input
          type="tel"
          :placeholder="$t('message.login.qsr_shoujihao')"
          class="px-3 py-3 w-full rounded border rounded-[5px]"
        />
      </div>
      <div>
        <span class="text-[20px]">{{ $t('message.login.yaoqingmaxuantian') }}</span>
        <input
          type="tel"
          :placeholder="$t('message.login.qsr_shoujihao')"
          class="px-3 py-3 w-full rounded border rounded-[5px]"
        />
      </div>
    </div>
    <button class="w-full rounded-full bg-black py-3 text-white my-10">
      <span class="text-white text-[25px]">{{ $t('message.login.next') }}</span>
    </button>
    <SocialLoginForm />
  </div>
</template>
<script>
import Axios from "@/api/login/login";
import { mapState } from "vuex";
import SocialLoginForm from "../components/SocialLoginForm";

export default {
  name: "login",
  data() {
    return {
      countryCode: "",
      phoneNumber: "",
      activeTab: 0,
    };
  },
  components: {
    SocialLoginForm,
  },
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
