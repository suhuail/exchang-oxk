<template>
  <div class="w-full px-32 mt-4 flex flex-col">
    <p class="text-[32px]">{{ $t('message.transaction.withdraw' )}}</p>
    <div class="w-full flex flex-col">
      <div class="w-full flex justify-between items-start mt-4">
        <WithdrawPanel />
        <FaqPanel />
      </div>
      <div class="w-full">
        <TransactionHistory />
      </div>
    </div>
  </div>
</template>

<script>
import WithdrawPanel from "./withdrawPanel.vue";
import FaqPanel from "./faqPanel";
import TransactionHistory from "./transactionHistory";
export default {
  name: "Withdraw",
  data() {
    return {
      activeName: 0,
    };
  },
  methods: {
    handleClick(tab, event) {
      console.log(tab, event);
    },
  },
  components: {
    FaqPanel,
    WithdrawPanel,
    TransactionHistory,
  },
};
</script>
