<template>
  <div class="px-[150px] pt-[20px]">
    <div class="flex gap-[10px] text-[20px]">
      <span class="text-[#929292]">{{
        $t("message.discover.tradingSquare")
      }}</span>
      <span class="text-[#929292]">&gt;</span>
      <span>{{ $t("message.discover.my") }}</span>
    </div>
    <div class="mt-[30px] flex justify-between items-center">
      <div class="flex flex-col gap-[1px]">
        <p class="text-[18px]">
          {{ $t("message.discover.totalAssetValuation") }}
        </p>
        <p class="text-[54px]/[76px]">0.00</p>
        <p class="text-[18px] text-[#929292]">
          {{ $t("message.discover.todayYield") }}
          <span class="text-black">+0.00 (+0.00%)</span>
        </p>
      </div>
      <img src="/images/usdt.png" class="w-[200px] h-[200px]" alt="" />
    </div>
    <div class="flex justify-between border-b-[1px] border-[#f3f3f3]">
      <div class="flex gap-[20px]">
        <span
          v-for="(item, index) in menus"
          :key="index"
          class="flex items-center cursor-pointer text-[#929292] text-[28px] pb-[10px]"
          :class="{
            'text-black border-b-[4px] border-solid border-[#000]':
              item.value === currentMenu,
          }"
          @click="currentMenu = item.value"
        >
          {{ item.label }}
        </span>
      </div>
      <div class="py-[1px]">
        <el-button>
          <div class="text-[18px] flex items-center text-black gap-[3px]">
            <img
              src="/images/icons/book-black.svg"
              alt=""
              class="w-[18px] h-[18px]"
            />{{ $t("message.discover.followGuidance") }}
          </div></el-button
        >
      </div>
    </div>
    <div class="mt-[45px] flex gap-[121px]">
      <div>
        <p class="text-[18px] text-[#929292]">
          {{ $t("message.discover.strategyTotalUser") }}(USDT)
        </p>
        <p class="text-[20px]">0.00</p>
      </div>
      <div>
        <p class="text-[18px] text-[#929292]">
          {{ $t("message.discover.strategyTotalAsset") }}(USDT)
        </p>
        <p class="text-[20px]">+0.00</p>
      </div>
      <div>
        <p class="text-[18px] text-[#929292]">
          {{ $t("message.discover.strategyTotalYield") }}(USDT)
        </p>
        <p class="text-[20px]">- -</p>
      </div>
    </div>
    <div class="mt-[48px]">
      <div class="flex justify-between">
        <span class="text-[24px] font-[500]">{{
          $t("message.discover.running")
        }}</span>
        <el-button>
          <div class="flex items-center gap-[10px]">
            <img src="/images/icons/history.svg" alt="" />
            {{ $t("message.discover.historyStrategy") }}
          </div>
        </el-button>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "my",
  data() {
    return {
      menus: [
        {
          label: this.$t("message.discover.strategy"),
          value: "strategy",
        },
        {
          label: this.$t("message.discover.contract"),
          value: "contract",
        },
        {
          label: this.$t("message.discover.spot"),
          value: "spot",
        },
      ],
      currentMenu: "strategy",
    };
  },
};
</script>
<style>
.el-button {
  border: none;
  background-color: #f3f3f3;
}
</style>
