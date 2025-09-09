<template>
  <div class="w-full flex gap-2 p-8 border">
    <img src="~@/assets/images/account/icon4.png" class="w-9 h-9" alt="logo" />
    <div class="flex flex-col gap-2">
      <div class="flex gap-2">
        <p>{{$t('message.asset.financial.autoEarn')}}</p>
        <div class="text-[#31BD65] border border-[#31BD65] rounded-md">
          {{$t('message.asset.enabled')}}
        </div>
      </div>
      <p class="text-[#929292] text-[15px]">{{$t('message.asset.financial.idleFundsEarning')}}</p>
    </div>
  </div>
</template>
<script>
export default {
  name: "AutoEarn",
  data() {
    return {};
  },
};
</script>
