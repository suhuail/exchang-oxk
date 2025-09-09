<template>
  <div
    class="w-full mt-16 border rounded-[10px] border-[#D9D9D9] flex flex-col gap-5 px-12 py-8"
  >
    <p class="text-[32px]">市场行情</p>
    <div class="w-full flex flex-col">
      <div class="w-full flex border-b border-[#929292] gap-8">
        <button
          v-for="(item, index) in tabOptionItems"
          :key="index"
          @click="activeTabIndex = index"
          :class="[
            'pb-3 text-[18px]',
            activeTabIndex === index
              ? 'text-black border-b border-black'
              : 'text-mutedblack',
          ]"
        >
          {{ item }}
        </button>
      </div>

      <div class="w-full mx-auto mt-4">
        <div
          class="grid grid-cols-[5fr_3fr_2fr] text-gray-500 text-sm font-medium border-b border-[#929292] pb-3 mb-3"
        >
          <div>名称</div>
          <div>最新价</div>
          <div class="text-right">涨跌幅</div>
        </div>

        <div
          v-for="(coin, index) in cryptoList"
          :key="index"
          class="grid grid-cols-[5fr_3fr_2fr] items-center py-4 border-b border-[#929292] hover:bg-gray-50"
        >
          <div class="flex items-center space-x-2">
            <img
              :src="getLogoSrc(coin.name)"
              alt="logo"
              class="w-9 h-9 rounded-full"
            />
            <span class="text-black text-[20px]">{{ coin.name }}</span>
          </div>

          <div class="text-black text-[18px]">
            {{ coin.price }}
          </div>

          <div
            :class="[
              'font-medium text-right text-[18px]',
              coin.change.startsWith('+') ? 'text-green-500' : 'text-red-400',
            ]"
          >
            {{ coin.change }}
          </div>
        </div>
      </div>

      <a href="#" class="text-[20px] underline text-center mt-5">查看更多</a>
    </div>
  </div>
</template>
<script>
export default {
  name: "MarketCondition",
  data() {
    return {
      activeTabIndex: 0,
      tabOptionItems: ["自选", "主流币", "热门榜", "涨幅榜", "涨幅榜"],
      cryptoList: [
        {
          name: "BTC",
          price: "$95,661.80",
          change: "-2.29%",
        },
        {
          name: "ETH",
          price: "$3,354.37",
          change: "-3.09%",
        },
        {
          name: "SOL",
          price: "$95,661.80",
          change: "-2.26%",
        },
        {
          name: "OKX",
          price: "$196.88",
          change: "-5.21%",
        },
        {
          name: "TON",
          price: "$5.2460",
          change: "-4.27%",
        },
        {
          name: "DOGE",
          price: "$0.34743",
          change: "-4.27%",
        },
        {
          name: "XRP",
          price: "$2.3193",
          change: "+0.26%",
        },
      ],
    };
  },
  methods: {
    getLogoSrc(filename) {
      return require(`@/assets/images/coin/${filename}.png`);
    },
  },
};
</script>
