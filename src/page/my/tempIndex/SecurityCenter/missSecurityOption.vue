<template>
  <div class="w-full flex flex-col">
    <div class="w-full bg-[#FFFAF7] p-7 flex items-center gap-4">
      <img
        :src="require('@/assets/images/account/icon3.png')"
        alt="security"
        class="w-12 h-12"
      />
      <div class="flex flex-col">
        <p class="text-[26px] font-bold">未完成安全设置项</p>
        <p class="text-mutedblack">完成系统建议的安全设置提升账户安全</p>
      </div>
    </div>
    <div class="w-full p-4 flex justify-between items-center border">
      <div class="flex gap-3">
        <img
          :src="require('@/assets/images/account/icon4.png')"
          alt="security"
          class="w-8 h-8"
        />
        <div class="flex flex-col gap-1">
          <div class="flex gap-1">
            <p class="text-black text-[20px]">通行密钥</p>
            <span
              class="ml-2 rounded-[5px] bg-[#B9F547] px-[5px] py-[3px] font-bold"
            >
              推荐
            </span>
          </div>
          <p class="text-mutedblack">无需密码或验证码，快捷登录更安全</p>
        </div>
      </div>
      <button class="text-[#4285F4] font-medium text-[15px]">设置</button>
    </div>
    <div class="w-full p-4 flex justify-between items-center border">
      <div class="flex gap-3">
        <img
          :src="require('@/assets/images/account/icon5.png')"
          alt="security"
          class="w-8 h-8"
        />
        <div class="flex flex-col gap-1">
          <p class="text-black text-[20px]">身份验证 App</p>
          <p class="text-mutedblack">使用验证码进行登录等操作</p>
        </div>
      </div>
      <button class="text-[#4285F4] font-medium text-[15px]">设置</button>
    </div>
  </div>
</template>
<script>
export default {
  name: "MissSecurityOption",
  data() {
    return {};
  },
  components: {},
};
</script>
