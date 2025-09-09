<template>
  <div class="w-full flex col-span-3 flex-col gap-5">
    <div class="w-full flex justify-between items-center">
      <p class="text-[36px] font-bold">{{ $t('message.asset.fees.vipBenefits') }}</p>
      <a href="#" class="font-solid underline">{{ $t('message.asset.fees.feeComparison') }}</a>
    </div>
    <div class="w-full grid grid-cols-3 gap-4">
      <div
        v-for="(item, index) in 6"
        :key="index"
        class="bg-[#F3F3F3] p-9 rounded-[20px]"
      >
        <p class="text-[18px] font-medium">{{ $t('message.asset.fees.spotUSDTTradingPair') }}</p>
        <div class="flex gap-16">
          <div class="flex flex-col">
            <p class="text-[15px] text-[#929292]">{{ $t('message.asset.fees.makerFee') }}</p>
            <p class="text-[28px] font-bold">0.080%</p>
          </div>
          <div class="flex flex-col">
            <p class="text-[15px] text-[#929292]">{{ $t('message.asset.fees.takerFee') }}</p>
            <p class="text-[28px] font-bold">0.100%</p>
          </div>
        </div>
      </div>
    </div>
    <div
      class="w-full py-7 flex justify-center items-center bg-[#F3F3F3] rounded-[20px]"
    >
      <div class="flex items-center">
        <img
          src="~@/assets/images/account/24h.svg"
          class="w-[50px] h-[50px]"
          alt="24h"
        />
        <div class="flex flex-col">
          <p class="text-[18px] font-bold">{{ $t('message.asset.fees.dailyWithdrawalLimit') }}</p>
          <p class="text-[22px] font-bold">10,000,000 USD</p>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "LevelInfoPanel",
  data() {
    return {};
  },
  components: {},
};
</script>
