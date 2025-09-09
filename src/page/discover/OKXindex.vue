<template>
  <div>
    <div class="flex items-center gap-[15px] mt-[25px]">
      <span
        v-for="(item, index) in options"
        :key="item.value"
        class="text-[16px]/[22px] cursor-pointer p-2 rounded-[5px]"
        :class="
          currency === index
            ? 'bg-black text-white'
            : 'bg-[#f3f3f3] text-[#929292]'
        "
        @click="currency = index"
        >{{ item.label }}</span
      >
    </div>
    <div class="mt-[25px] flex flex-wrap justify-between">
      <div
        v-for="item in 30"
        :key="item"
        class="w-[388px] py-[21px] px-[17px] border-[1px] border-[#F3F3F3] flex flex-col gap-[12px]"
      >
        <div class="flex justify-between">
          <span class="text-[20px]/[28px]">BTC/USD</span>
          <span class="text-[20px]/[28px] font-[500] text-[#31BD65]"
            >+2.95%</span
          >
        </div>
        <p class="text-[36px]/[50px] font-[500] text-[#31BD65]">$83,407.6</p>
        <div>
          <p class="text-[16px]/[22px] text-[#929292]">24 小时最低 $79,917.0</p>
          <p class="text-[16px]/[22px] text-[#929292]">24 小时最高 $83,544.2</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "OKXindex",
  data() {
    return {
      currency: 0,
      options: [
        {
          value: "priceIndex",
          label: this.$t("message.discover.priceIndex"),
        },
        {
          value: "USDTIndex",
          label: this.$t("message.discover.USDTIndex"),
        },
        {
          value: "USDCIndex",
          label: this.$t("message.discover.USDCIndex"),
        },
        {
          value: "BTCIndex",
          label: this.$t("message.discover.BTCIndex"),
        },
      ],
    };
  },
};
</script>

<style scoped></style>
