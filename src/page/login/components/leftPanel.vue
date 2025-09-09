<!-- 选择区号组件 -->
<template>
  <div class="bg-[#121212] w-2/5 h-full flex justify-center items-center">
    <div class="w-[512px] flex flex-col justify-center items-center gap-10">
      <div class="flex flex-col items-center">
        <p class="text-white text-[40px]">安心交易!</p>
        <p class="text-white text-[21px]">
          欧易对您的资产持有 1:1的储备金，我们也会定期发布储 备金证明审计结果
        </p>
      </div>
      <img
        :src="require('@/assets/images/auth/login.png')"
        alt="land"
        class="w-96"
      />
      <div class="w-full bg-[#27282A] px-6 py-8 flex flex-col gap-1">
        <p class="text-[22px] text-white">加入我们的 Telegram 社区</p>
        <p class="text-white">学课程、享福利、共交流</p>
      </div>
    </div>
  </div>
</template>
<script>
import { mapState } from "vuex";
export default {
  name: "selector",
  data() {
    return {
      show: false,
      countryNum: "86",
    };
  },
  computed: {
    ...mapState({
      cuntryCode: (state) => state.cuntryCode,
    }),
    cuntryCodes: {
      get() {
        return this.cuntryCode;
      },
      set(val) {
        return this.$store.commit("SETCUNTRYCODE", val);
      },
    },
  },
  watch: {
    cuntryCodes(val) {
      if (val) {
        this.show = false;
      }
    },
  },
  methods: {
    isShow() {
      this.show = true;
    },
    isClose() {
      this.show = false;
    },
  },
};
</script>
<style scoped>
@import url("../../../assets/login/selector.css");
</style>
