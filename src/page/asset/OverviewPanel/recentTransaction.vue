<template>
  <div class="w-full flex flex-col gap-4 p-8 border rounded-[20px]">
    <p class="text-[24px] font-medium">{{$t('message.asset.recentTransaction')}}</p>
    <div class="w-full flex flex-col gap-2">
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
          title: this.$t('message.asset.withdraw') + " USDT",
          time: "2025/02/24 23:35:31",
          amount: -0.5,
          coin: "USDT",
        },
        {
          title: this.$t('message.asset.overview.transferFromTradingAccount') + " USDT",
          time: "2025/02/24 23:35:30",
          amount: 0.5,
          coin: "USDT",
        },
        {
          title: this.$t('message.asset.overview.transferToTradingAccount') + " BTC",
          time: "2025/02/24 23:33:34",
          amount: -0.00001434,
          coin: "BTC",
        },
      ],
    };
  },
};
</script>
