<template>
  <div class="w-full border border-[#D9D9D9] rounded-[5px] p-7">
    <div class="w-full flex flex-col gap-2 relative">
      <p class="text-[24px] font-medium">推荐下载 App 享受便捷交易体验</p>
      <div class="flex gap-4">
        <img
          :src="require('@/assets/images/account/qrcode.png')"
          alt="qrcode"
          class="w-[100px] h-[100px]"
        />
        <div class="flex flex-col gap-3">
          <p class="text-[20px]">欧易 OKX App</p>
          <p class="text-[18px] text-mutedblack">iOS & Android 请直接扫码</p>
        </div>
      </div>
      <button class="absolute top-0 right-0">
        <i class="pi pi-times" />
      </button>
    </div>
  </div>
</template>
<script>
export default {
  name: "DownloadApp",
  data() {
    return {};
  },
};
</script>
