<template>
  <div class="w-1/3 rounded-[10px] border border-[#D9D9D9] p-8 select-none">
    <div class="w-full flex flex-col justify-between gap-8">
      <p class="text-[22px] font-medium">{{$t('message.transaction.faq')}}</p>
      <p class="text-[15px]">{{$t('message.transaction.withdrawQuestion1')}}</p>
      <p class="text-[15px]">{{$t('message.transaction.withdrawQuestion2')}}</p>
      <p class="text-[15px]">{{$t('message.transaction.withdrawQuestion3')}}</p>
      <p class="text-[15px]">{{$t('message.transaction.withdrawQuestion4')}}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "FaqPanel",
  data() {
    return {};
  },
  methods: {},
};
</script>
