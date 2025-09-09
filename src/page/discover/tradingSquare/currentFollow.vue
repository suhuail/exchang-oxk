<template>
  <div>
    <div
      class="bg-[#f3f3f3] py-[12px] px-[17px] rounded-[10px] flex items-center text-[16px] text-black gap-[5px]"
    >
      <i class="el-icon-info text-[20px]"></i>
      <span>交易员已开启策略保护，仅跟单用户可查看全部订单信息</span>
    </div>
    <div class="flex gap-[24px] mt-[25px]">
      <div
        class="px-[10px] py-[8px] rounded-[4px] cursor-pointer"
        :class="[
          ' text-[#929292]',
          activeTab === item.value ? 'text-black bg-[#f3f3f3]' : '',
        ]"
        v-for="(item, index) in tabs"
        :key="index"
        @click="handleTabClick(item.value)"
      >
        {{ item.name }}
      </div>
    </div>
    <div class="mt-[20px]">
      <div
        v-for="(item, index) in 5"
        :key="index"
        class="border-b-[1px] border-[#f3f3f3] py-[20px]"
      >
        <div class="flex gap-[10px] items-center">
          <img
            src="/images/color-coins.svg"
            class="w-[25px] h-[25px]"
            alt="coins"
          />
          <span class="text-[18px] text-black">******</span>
          <span
            class="text-[14px] text-black font-[500] bg-[#f3f3f3] h-[25px] flex items-center px-[10px] rounded-[5px]"
            >全仓</span
          >
          <span
            class="text-[14px] text-[#31BD65] font-[500] bg-[#31BD6540] h-[25px] flex items-center px-[10px] rounded-[5px]"
            >多100.00x</span
          >
          <span class="text-[14px] font-[500]">2025/03/17</span>
        </div>
        <div class="flex justify-between mt-[20px]">
          <div>
            <div class="flex items-center gap-[10px]">
              <span class="text-[18px] text-[#929292]">{{
                $t("message.discover.positionVolume")
              }}</span>
              <span class="text-[18px] text-black">******</span>
            </div>
            <div class="flex items-center gap-[10px]">
              <span class="text-[18px] text-[#929292]">{{
                $t("message.discover.margin")
              }}</span>
              <span class="text-[18px] text-black">191.02 USDT</span>
            </div>
          </div>
          <div>
            <div class="flex items-center gap-[10px]">
              <span class="text-[18px] text-[#929292]">{{
                $t("message.discover.markPrice")
              }}</span>
              <span class="text-[18px] text-black">******</span>
            </div>
            <div class="flex items-center gap-[10px]">
              <span class="text-[18px] text-[#929292]">{{
                $t("message.discover.openingAveragePrice")
              }}</span>
              <span class="text-[18px] text-black">******</span>
            </div>
          </div>
          <div>
            <div class="flex items-center gap-[10px]">
              <span class="text-[18px] text-[#929292]">{{
                $t("message.discover.floatingProfit")
              }}</span>
              <span class="text-[18px] text-[#31BD65]"
                >+338.4 USDT(+180.34%)</span
              >
            </div>
            <div class="flex items-center gap-[10px]">
              <span class="text-[18px] text-[#929292]">{{
                $t("message.discover.realizedProfit")
              }}</span>
              <span class="text-[18px] text-[#e65372]">-9.72 USDT</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "currentFollow",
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
