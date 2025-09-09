<template>
  <div class="w-full flex flex-col">
    <div class="w-full flex justify-between items-center">
      <div class="flex border-b uppercase gap-2">
        <p
          v-for="(item, index) in items"
          :key="index"
          @click="activeTab = index"
          :class="[
            'border-black pb-3',
            activeTab == index ? 'border-b text-black' : 'text-mutedblack',
          ]"
        >
          {{ item }}
        </p>
      </div>
      <a href="#" class="flex items-center gap-1">
        <p>{{ $t('message.transaction.allWithdrawTransactionHistory') }}</p>
        <i class="pi pi-chevron-right"></i>
      </a>
    </div>
    <div class="w-full flex flex-col mt-12">
      <div class="w-fll grid border-b pb-4 grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr]">
        <p
          v-for="(item, index) in headerItems"
          :key="index"
          :class="[
            'text-mutedblack',
            index == headerItems.length - 1 && 'text-right',
          ]"
        >
          {{ item }}
        </p>
      </div>
      <div>
        <div
          :key="index"
          v-for="(row, index) in recordItems"
          class="w-fll grid border-b py-4 grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr]"
        >
          <p
            v-for="(item, index) in row"
            :key="index"
            :class="[index == row.length - 1 && 'text-right']"
          >
            {{ item }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "TransactionHistory",
  data() {
    return {
      activeTab: 0,
      items: [this.$t("message.transaction.usdtWithdrawTransactionHistory"), this.$t("message.transaction.allWithdrawTransactionHistory")],
      headerItems: [
        this.$t("message.transaction.time"),
        this.$t("message.transaction.withdrawAddress"),
        this.$t("message.transaction.coinType"),
        this.$t("message.transaction.withdrawAmount"),
        this.$t("message.transaction.withdrawProgress"),
        this.$t("message.transaction.withdrawStatus"),
      ],
      recordItems: [
        [
          "2025/02/24 23:36:51",
          this.$t('message.transaction.internalTransfer'),
          "USDT",
          "0.5",
          "-",
          this.$t('message.transaction.transferredIn')
        ],
      ],
    };
  },
  methods: {},
};
</script>
