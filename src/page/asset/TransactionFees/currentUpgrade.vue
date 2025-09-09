<template>
  <div class="w-full bg-[#F3F3F3] mt-28 px-32 py-16">
    <p class="text-[36px] font-bold">{{ $t('message.asset.fees.upgradeToVIP1') }}</p>
    <p class="text-[#929292]">{{ $t('message.asset.fees.meetAnyCondition') }}</p>
    <div class="w-full mt-14 grid grid-cols-3 gap-6">
      <div
        :key="index"
        v-for="(item, index) in 3"
        class="bg-white rounded-[20px] p-7 flex justify-between gap-6 flex-col"
      >
        <div>
          <p class="text-[18px] font-bold">{{ $t('message.asset.fees.spotTradingVolume30Days') }}</p>
          <p class="text-[24px] font-bold">0 USD</p>
        </div>
        <div class="flex flex-col gap-4">
          <div class="w-full flex justify-between items-end">
            <div class="flex flex-col">
              <p class="text-[#929292]">{{ $t('message.asset.fees.remainingToReach') }}</p>
              <p class="text-[20px] font-medium">5,000,000 USD</p>
            </div>
            <p class="text-[20px] font-medium">{{ $t('message.asset.fees.currentlyReached') }} 0%</p>
          </div>
          <el-progress :text-inside="true"></el-progress>
        </div>
      </div>
    </div>
  </div>
</template>
