<template>
  <div class="w-full mt-5 flex select-none flex-col gap-4">
    <div class="flex gap-2 py-3 px-6 bg-[#FEF9F6] rounded-[10px]">
      <img src="@/assets/images/account/alert.svg" class="w-6 h-6" />
      <div class="flex flex-col">
        <p class="font-medium">{{$t('message.asset.overview.tradingDataUpdate')}}</p>
        <p class="mt-4">
          {{$t('message.asset.overview.tradingDataUpdateDescription')}}
        </p>
        <p class="font-medium mt-1">{{$t('message.asset.overview.viewTradingAccount')}}</p>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "UpdateAlert",
  data() {
    return {};
  },
};
</script>
