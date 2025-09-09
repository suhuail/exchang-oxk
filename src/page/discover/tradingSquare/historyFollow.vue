<template>
  <div class="mt-[20px]">
    <div
      v-for="(item, index) in 5"
      :key="index"
      class="border-b-[1px] border-[#f3f3f3] py-[20px]"
    >
      <div class="flex justify-between">
        <div class="flex gap-[10px] items-center">
          <img
            src="/images/icons/ltc.svg"
            class="w-[25px] h-[25px]"
            alt="coins"
          />
          <span class="text-[18px] text-black">LTCUSDT永续</span>
          <span
            class="text-[14px] text-black font-[500] bg-[#f3f3f3] h-[25px] flex items-center px-[10px] rounded-[5px]"
            >全仓</span
          >
          <span
            class="text-[14px] text-[#31BD65] font-[500] bg-[#31BD6540] h-[25px] flex items-center px-[10px] rounded-[5px]"
            >多100.00x</span
          >
        </div>
        <div class="flex gap-[5px] items-center">
          <span class="text-[16px] text-[#929292]">{{
            $t("message.discover.allClose")
          }}</span>
          <span class="text-[14px] text-[#f3f3f3]"> | </span>
          <img
            src="/images/icons/all-close.svg"
            alt="all-close"
            class="w-[20px] h-[20px]"
          />
        </div>
      </div>
      <div class="flex justify-between mt-[20px]">
        <div>
          <div class="flex items-center gap-[10px]">
            <span class="text-[18px] text-[#929292]">{{
              $t("message.discover.openingTime")
            }}</span>
            <span class="text-[18px] text-black">2025/03/16 23:45:02</span>
          </div>
          <div class="flex items-center gap-[10px]">
            <span class="text-[18px] text-[#929292]">{{
              $t("message.discover.allCloseTime")
            }}</span>
            <span class="text-[18px] text-black">2025/03/16 23:45:02</span>
          </div>
        </div>
        <div>
          <div class="flex items-center gap-[10px]">
            <span class="text-[18px] text-[#929292]">{{
              $t("message.discover.openingAveragePrice")
            }}</span>
            <span class="text-[18px] text-black">89.11 USDT</span>
          </div>
          <div class="flex items-center gap-[10px]">
            <span class="text-[18px] text-[#929292]">{{
              $t("message.discover.closingAveragePrice")
            }}</span>
            <span class="text-[18px] text-black">92.94 USDT</span>
          </div>
        </div>
        <div>
          <div class="flex items-center gap-[10px]">
            <span class="text-[18px] text-[#929292]">{{
              $t("message.discover.yield")
            }}</span>
            <span class="text-[18px] text-[#31BD65]">+305.79 USDT</span>
          </div>
          <div class="flex items-center gap-[10px]">
            <span class="text-[18px] text-[#929292]">{{
              $t("message.discover.yieldRate")
            }}</span>
            <span class="text-[18px] text-[#31BD65]">+211.82%</span>
          </div>
        </div>
        <div class="w-[300px]">
          <div class="flex items-center gap-[10px]">
            <span class="text-[18px] text-[#929292]">{{
              $t("message.discover.closingVolume")
            }}</span>
            <span class="text-[18px] text-black"> 7,528.91 USDT</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "historyFollow",
  data() {
    return {
      tabs: [
        {
          name: this.$t("message.discover.summary"),
          value: "summary",
        },
        {
          name: this.$t("message.discover.detail"),
          value: "detail",
        },
      ],
      activeTab: "summary",
    };
  },
  methods: {
    handleTabClick(value) {
      this.activeTab = value;
    },
  },
};
</script>
