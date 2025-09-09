<template>
  <div class="w-full py-20 flex justify-center items-center">
    <div class="flex items-center flex-col gap-8">
      <img
        src="@/assets/images/account/verifySuccess.png"
        alt="success"
        class="w-[182px] h-[182px]"
      />
      <p class="mt-8 text-[30px] font-bold text-black">{{$t('message.account.kyc.kycSuccess')}}</p>
      <p class="text-[20px]">{{$t('message.account.kyc.successDescription')}}!</p>
    </div>
  </div>
</template>
<script>
export default {
  name: "IDAuthentication",
  data() {
    return {};
  },
  components: {},
};
</script>
