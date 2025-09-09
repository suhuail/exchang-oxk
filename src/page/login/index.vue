<!-- 登录 -->
<template>
  <div class="w-full h-[calc(100vh-86px)] flex">
    <LeftPanel />
    <div class="w-full flex-1 flex justify-center items-center h-full">
      <div class="flex flex-col w-full md:w-[640px]">
        <p class="text-black text-[52px] font-[500]">
          {{ $t("message.login.denglu") }}
        </p>
        <div class="flex gap-8 mt-12">
          <button
            v-for="(label, index) in tabs"
            :key="index"
            @click="changeTab(index)"
            :class="[
              'text-[20px] pb-2',
              activeTab === index
                ? 'border-b border-black text-black'
                : 'border-b-0 text-mutedblack',
            ]"
          >
            {{ label }}
          </button>
        </div>
        <!-- Tab Content -->
        <div v-if="activeTab === 0">
          <!-- 手机 tab content -->
          <div class="flex items-center rounded-[5px] border mt-3">
            <div @click="countrySelectModalShow" class="px-3 w-24">
              <span class="w-12">+ {{ cuntryCode }}</span>
            </div>
            <input
              type="tel"
              v-model="phoneNumber"
              :placeholder="$t('message.login.qsr_shoujihao')"
              class="px-3 py-3 w-full rounded"
            />
          </div>
        </div>
        <div v-else-if="activeTab === 1">
          <!-- 邮箱/子账户 tab content -->
          <div class="flex items-center rounded-[5px] border mt-3">
            <input
              type="text"
              v-model="email"
              :placeholder="$t('message.login.qsr_youxiang')"
              class="px-3 py-3 w-full rounded"
            />
          </div>
        </div>
        <div v-else>
          <!-- 二维码 tab content -->
          <div class="flex items-center justify-center mt-8 gap-4">
            <img src="@/assets/images/account/qrcode.png" :alt="$t('message.login.qrcode')" class="w-1/2" />
            <div class="w-1/2 flex flex-col items-center">
              <video autoplay loop muted class="w-full">
                <source src="@/assets/videos/qrcode.mp4" type="video/mp4" />
                {{ $t('message.login.videoNotSupported') }}
              </video>
            </div>
          </div>
          <div class="flex justify-center items-center text-center my-4">
            <p class="w-1/2 text-center text-[16px]">
              {{ $t('message.login.qrInstruction') }}
            </p>
          </div>
        </div>
        <!-- Password Fields (after Next is clicked) -->
        <div v-if="showPasswordInput" class="my-3">
          <div class="flex justify-between items-center mb-2">
            <label for="password" class="text-black">{{ $t('message.login.mima') }}</label>
            <a href="#" class="text-blue-500">{{ $t('message.login.wangjimima') }}</a>
          </div>
          <div class="relative">
            <el-input
              v-model="password"
              type="password"
              :placeholder="$t('message.account.securityCenter.changePassword.newPasswordPlaceholder')"
              show-password
              class="mb-2"
            />
          </div>
          <button class="w-full rounded-full bg-black py-3 text-white">
            <span class="text-white text-[25px]">{{ $t('message.login.denglu') }}</span>
          </button>
        </div>
        <!-- Next Button (only for first and second tab) -->
        <button
          v-if="activeTab !== 2 && !showPasswordInput"
          class="w-full rounded-full bg-black py-3 text-white my-12"
          @click="showPasswordInput = true"
        >
          <span class="text-white text-[25px]">{{ $t('message.login.next') }}</span>
        </button>
        <div class="flex justify-center text-[18px]">
          <span class="text-mutedblack">{{ $t('message.login.noAccount') }}</span>
          <a href="#" class="underline">{{ $t('message.login.lijizhuce') }}</a>
        </div>
        <SocialLoginForm />
        <div class="flex justify-center mt-8">
          <span class="text-mutedblack">
            {{ $t('message.login.recaptchaProtection') }}
          </span>
          <a href="#" class="underline">{{ $t('message.login.learnMore') }}</a>
        </div>
      </div>
    </div>
    <selector-country ref="selecCoun" />
  </div>
</template>
<script>
import Axios from "@/api/login/login";
import LeftPanel from "./components/leftPanel";
import { mapState } from "vuex";
import SocialLoginForm from "./components/SocialLoginForm.vue";
import selectorCountry from "./components/selecterPup";

export default {
  name: "login",
  data() {
    return {
      countryCode: "+65",
      phoneNumber: "",
      email: "",
      password: "",
      tabs: [this.$t("message.login.shoujihao"), this.$t("message.login.youxiang"), this.$t("message.login.qrcode")],
      activeTab: 0,
      showPasswordInput: false,
    };
  },
  components: {
    LeftPanel,
    selectorCountry,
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
    changeTab(index) {
      this.activeTab = index;
      this.showPasswordInput = false; // Reset password field when tab changes
      this.phoneNumber = "";
      this.email = "";
      this.password = "";
    },
  },
};
</script>
