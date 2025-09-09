<template>
  <div class="w-full border border-[#D9D9D9] rounded-[5px] py-5 px-7">
    <div class="w-full flex justify-center items-center gap-2">
      <div class="w-3/5 flex flex-col justify-between">
        <p class="text-[18px] text-mutedblack">领取红包</p>
        <p class="text-[19px] text-black mt-2">
          完成注册入金交易领取狗狗币红包, 点击链接立即参与
        </p>
        <a class="text-[19px] text-black underline mt-10">立即参与</a>
      </div>
      <img
        :src="require('@/assets/images/account/activity.png')"
        alt="activity"
        class="w-2/5 h-auto"
      />
    </div>
  </div>
</template>
<script>
export default {
  name: "RedEnvelope",
  data() {
    return {};
  },
};
</script>
