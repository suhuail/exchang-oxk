<template>
  <div class="w-full flex flex-col gap-4 p-8 border rounded-[20px]">
    <div class="flex justify-between mt-2">
      <p class="text-[24px] font-medium">{{$t('message.asset.overview.distribute')}}</p>
      <button
        @click="dropdownOpen = !dropdownOpen"
        class="w-8 h-8 flex items-center justify-center rounded-full bg-[#F5F5F5] shadow"
      >
        <svg
          :class="{ 'rotate-180': dropdownOpen }"
          class="transition-transform"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          viewBox="0 0 24 24"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
    </div>
    <div v-if="dropdownOpen" class="w-full flex flex-col gap-2">
      <el-progress
        :percentage="100"
        :stroke-width="12"
        :show-text="false"
      ></el-progress>
      <div
        v-for="(item, index) in assetCoin"
        :key="index"
        class="w-full flex justify-between items-center border-b py-4"
      >
        <div class="flex items-center gap-2">
          <div class="w-4 h-4 rounded-full bg-[#8991FF]"></div>
          <p class="text-[22px] font-bold">{{ item.token }}</p>
        </div>
        <div class="flex flex-col text-right">
          <p class="text-[22px] font-bold">{{ item.balance }}</p>
          <p class="text-[15px] text-[#929292]">{{ item.change }}%</p>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "DistributedPanel",
  data() {
    return {
      assetCoin: [
        {
          token: this.$t('message.asset.fund.title'),
          balance: "<₮0.01",
          change: 0.07,
        },
        {
          token: this.$t('message.asset.trading.title'),
          balance: "<₮0.84",
          change: 99.93,
        },
        {
          token: this.$t('message.asset.financial.title'),
          balance: "₮0",
          change: 3,
        },
      ],
      dropdownOpen: false,
    };
  },
};
</script>
