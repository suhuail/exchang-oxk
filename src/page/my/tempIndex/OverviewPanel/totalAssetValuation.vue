<template>
  <div class="w-full flex flex-col gap-2">
    <div class="flex items-center gap-3">
      <p class="text-black text-[24px]">总资产估值</p>
      <i class="pi pi-eye" style="color: #929292"></i>
    </div>
    <div class="flex items-end gap-2">
      <span class="text-black text-[44px] leading-none">1.37</span>
      <button class="flex items-center gap-2">
        <span>USDT</span>
        <i class="pi pi-angle-down" style="color: #9292929"></i>
      </button>
    </div>
    <div class="flex items-end gap-2">
      <span class="text-black text-[18px] underline">今日</span>
      <span class="text-[#E65372] text-[18px]">-₮0.03(-2.14%)</span>
    </div>
    <div class="w-full flex items-center gap-3 mt-6">
      <button
        v-for="(item, index) in viewOptionItems"
        :key="index"
        @click="activeViewIndex = index"
        :class="[
          'rounded-full border border-[#EAECEF] px-6 py-2',
          activeViewIndex === index
            ? 'bg-black text-white'
            : 'text-black bg-white',
        ]"
      >
        {{ item }}
      </button>
    </div>
    <div class="w-full flex justify-end items-center gap-2 mt-3">
      <button
        v-for="(item, index) in periodOptionItems"
        :key="index"
        @click="activePeriodIndex = index"
        :class="[
          'rounded-[5px] px-3 py-1',
          activePeriodIndex === index
            ? 'bg-[#EAECEF] text-black'
            : 'text-mutedblack bg-white',
        ]"
      >
        {{ item }}
      </button>
    </div>
    <div class="w-full h-96 border flex justify-center items-center">
      <h2 class="text-[32px] font-bold text-mutedblack">Graph Section</h2>
    </div>
  </div>
</template>
<script>
export default {
  name: "TotalAssetValuation",
  data() {
    return {
      activeViewIndex: 0,
      activePeriodIndex: 0,
      viewOptionItems: ["充币", "闪兑", "提市", "资金划转"],
      periodOptionItems: ["1日", "1周", "1月", "半年"],
    };
  },
};
</script>
