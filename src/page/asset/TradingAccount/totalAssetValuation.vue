<template>
  <div
    class="w-full flex flex-col gap-4 items-center p-8 border rounded-[20px]"
  >
    <div class="w-full flex justify-between items-center">
      <div class="flex flex-col">
        <div classa="flex items-center gap-2">
          <span class="text-[24px]">资产估值</span>
          <i class="pi pi-eye" style="color: #929292"></i>
        </div>
        <div class="flex items-end gap-4">
          <p class="text-[44px] leading-none">₮0</p>
          <el-select
            v-model="currency"
            placeholder="Select"
            class="border-none w-24 p-0"
          >
            <el-option
              v-for="(item, index) in currencyOptions"
              :key="index"
              :label="item"
              :value="item"
            >
            </el-option>
          </el-select>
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
      </div>
    </div>
    <div class="border-b pb-2 flex w-full justify-between items-center gap-2">
      <div class="flex flex-row justify-start items-center w-2/3 gap-2">
        <i class="pi pi-search text-[#929292]"></i>
        <input class="w-full outline-none" placeholder="搜索" />
      </div>
      <div class="flex flex-row justify-between items-center gap-2">
        <el-checkbox>隐藏小额资产</el-checkbox>
        <div class="flex flex-row gap-2">
          <img src="@/assets/images/asset/small-exchange.svg" alt="Small Exchange" class="w-6 h-6" />
          小额兑换
        </div>
      </div>
    </div>
    <div class="w-full flex flex-col gap-4 p-8 border rounded-[20px]">
    <div class="w-full flex flex-row justify-between pb-2 border-b border-[#333]">
      <span>资产</span>
      <span>余额</span>
      <span>比例</span>
      <span></span>
    </div>
    <div class="w-full flex flex-col gap-2">
      <div
        v-for="(item, index) in assetCoin"
        :key="index"
        class="w-full flex flex-row justify-between items-center border-b border-[#333] py-4"
      >
        <div class="flex items-center gap-2">
          <img src="@/assets/images/coin/ETH.png" alt="ETH" class="w-9 h-9" />
          <div>
            <p class="font-medium">ETH</p>
            <p class="text-[#929292] text-[12px]">Tether</p>
          </div>
        </div>
        <div class="flex flex-col items-end min-w-[80px]">
          <p class="text-[16px]">0</p>
          <p class="text-[#929292] text-[12px]">￥0</p>
        </div>
        <div class="flex flex-col items-end min-w-[100px]">
          <p class="text-[#929292] text-[14px]">0.00%</p>
          <div class="w-16 h-1 bg-[#222] rounded mt-1">
            <div class="h-1 rounded bg-[#fff] w-1/4"></div>
          </div>
        </div>
        <i class="pi pi-ellipsis-h text-[#929292]"></i>
      </div>
    </div>
  </div>
  </div>
</template>
<script>
export default {
  name: "TotalAssetValuation",
  data() {
    return {
      currency: "USDT",
      activeViewIndex: 0,
      viewOptionItems: ["交易", "闪兑", "资金划转"],
      currencyOptions: ["USDT", "USDC"],
      assetCoin: Array.from({ length: 20 }, () => ({})),
    };
  },
};
</script>
