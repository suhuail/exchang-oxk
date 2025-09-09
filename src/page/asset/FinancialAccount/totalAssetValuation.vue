<template>
  <div
    class="w-full flex flex-col gap-4 items-center p-8 border rounded-[20px]"
  >
    <div class="w-full flex justify-between items-center">
      <div class="w-full flex justify-between items-center">
        <div class="flex flex-col gap-3">
          <div class="w-full flex items-center">
            <span class="text-[24px]">{{$t('message.asset.earn')}}</span>
            <span class="text-[24px] ml-5 text-[#929292]">{{$t('message.asset.loan')}}</span>
            <span class="text-[24px] ml-5 text-[#929292]">Jumpstart</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-[24px]">{{$t('message.asset.financial.totalEarning')}}</span>
            <i class="pi pi-eye ml-2" style="color: #929292"></i>
          </div>
          <div class="flex items-end gap-4">
            <p class="text-[44px] leading-none">₮0.84</p>
            <el-select
              v-model="currency"
              :placeholder="$t('message.asset.currency')"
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
          <div class="flex items-center gap-2">
            <span class="text-[18px]">{{$t('message.asset.financial.yesterdayEarning')}}</span>
            <span class="text-[#31BD65] text-[18px] ml-2">+₮0.00(0.00%)</span>
          </div>
        </div>

        <div class="w-fit flex items-center gap-3 mt-6">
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
  </div>
</template>
<script>
export default {
  name: "TotalAssetValuation",
  data() {
    return {
      currency: "USDT",
      activeViewIndex: 0,
      viewOptionItems: [
        this.$t("message.asset.financial.earnOverview"),
        this.$t("message.asset.financial.closedOrders"),
        this.$t("message.asset.financial.transactionHistory")
      ],
      currencyOptions: ["USDT", "USDC"],
    };
  },
};
</script>
