<template>
  <div class="w-full flex flex-col gap-4 p-8 border rounded-[20px]">
    <p class="text-[24px] font-medium">{{$t('message.asset.overview.assetDistribution')}}</p>
    <div class="border-b pb-2 flex w-full justify-between items-center gap-2">
      <i class="pi pi-search text-[#929292]"></i>
      <input class="w-full outline-none" :placeholder="$t('message.asset.search')" />
      <el-checkbox>{{$t('message.asset.hideSmallAsset')}}</el-checkbox>
    </div>
    <div class="w-full flex flex-col gap-2">
      <p class="text-[20px] font-medium">{{$t('message.asset.currency')}}</p>
      <div class="w-full flex justify-between items-center pb-2 border-b">
        <p>{{$t('message.asset.asset')}}</p>
        <p>{{$t('message.asset.position')}}</p>
      </div>
      <div
        v-for="(item, index) in assetCoin"
        :key="index"
        class="w-full flex justify-between items-center border-b py-4"
      >
        <div class="flex items-center gap-1">
          <img src="@/assets/images/coin/ETH.png" class="w-9 h-9" />
          <div class="flex flex-col">
            <p class="text-[20px] font-medium">{{ item.token }}</p>
            <p class="text-[#929292]">{{ item.name }}</p>
          </div>
        </div>
        <div class="flex flex-col">
          <p class="text-[20px] font-medium">{{ item.balance }}</p>
          <p class="font-medium text-[#929292]">{{ item.change }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "AssetDistribution",
  data() {
    return {
      assetCoin: [
        {
          token: "ETH",
          name: "Tehter",
          balance: "0.84365695",
          change: "₮0.84",
        },
        {
          token: "USDT",
          name: "Bitcoin",
          balance: "<0.00000001",
          change: "<₮0.01",
        },
      ],
    };
  },
};
</script>
