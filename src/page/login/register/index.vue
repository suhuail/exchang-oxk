<!-- 登录 -->
<template>
  <div class="w-full h-[calc(100vh-86px)] flex">
    <LeftPanel />
    <div class="w-full flex-1 flex justify-center h-full">
      <RegionInput v-if="step === 0" @next="showEmailInput" />
      <EmailInput v-if="step === 1" />
    </div>
    <selector-country ref="selecCoun" />
  </div>
</template>
<script>
import Axios from "@/api/login/login";
import LeftPanel from "../components/leftPanel";
import { mapState } from "vuex";
// import SocialLoginButton from "./components/SocialLoginButton.vue";
import selectorCountry from "../components/selecterPup";
import RegionInput from "./RegionInput";
import EmailInput from "./EmailInput";

export default {
  name: "login",
  data() {
    return {
      countryCode: "",
      phoneNumber: "",
      activeTab: 0,
      step: 0,
    };
  },
  components: {
    LeftPanel,
    RegionInput,
    EmailInput,
    selectorCountry,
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
    showEmailInput() {
      this.step = 1;
    },
  },
};
</script>
