<template>
  <div class="w-full flex flex-col gap-4 p-8 border rounded-[20px]">
    <p class="text-[24px] font-medium">{{$t('message.asset.recentTransaction')}}</p>
    <div v-if="assetCoin.length > 0" class="w-full flex flex-col gap-2">
      <div
        v-for="(item, index) in assetCoin"
        :key="index"
        class="w-full flex justify-between items-center border-b py-4"
      >
        <div class="flex flex-col gap-2">
          <p class="text-[18px] font-medium">{{ item.title }}</p>
          <p class="text-[#929292]">{{ item.time }}</p>
        </div>
        <div
          :class="[
            'flex items-center gap-1 text-[18px]',
            item.amount > 0 && 'text-[#31BD65]',
          ]"
        >
          <p>{{ item.amount }}</p>
          <p>{{ item.coin }}</p>
        </div>
      </div>
      <a href="#" class="flex items-center justify-end">
        <p class="text-[20px] font-medium">{{$t('message.asset.viewMore')}}</p>
        <i class="pi pi-chevron-right"></i>
      </a>
    </div>
    <div v-else class="flex flex-col items-center justify-center py-20">
      <img src="@/assets/images/asset/notransaction.svg" alt="No transaction" class="w-24 h-24" />
      <p class="text-[20px] font-medium mt-4">{{$t('message.asset.noRecord')}}</p>
      <p class="text-[18px] text-[#929292]">{{$t('message.asset.makeFirstTrade')}}</p>
    </div>
  </div>
</template>
<script>
export default {
  name: "RecentTransaction",
  data() {
    return {
      assetCoin: [
        {
          title: this.$t('message.asset.simpleEarnSubscription') + " USDT",
          time: "2025/02/24 23:35:30",
          amount: -0.5,
          coin: "USDT",
        },
        {
          title: this.$t('message.asset.deposit') + " USDT",
          time: "2025/02/24 23:35:31",
          amount: 0.5,
          coin: "USDT",
        },
      ],
    };
  },
};
</script>
