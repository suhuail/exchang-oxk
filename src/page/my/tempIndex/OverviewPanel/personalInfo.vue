<template>
  <div class="w-full mt-5 flex justify-between gap-20">
    <div class="w-full flex justify-between">
      <div class="flex gap-5">
        <img
          :src="require('@/assets/images/account/avatar.png')"
          alt="avatar"
          class="w-20 h-20"
        />
        <div class="flex flex-col">
          <span class="text-black font-bold text-[24px]">198***@qq.com</span>
          <div class="flex gap-1">
            <span class="text-mutedblack text-[18px]">625418179654137611</span>
            <button>
              <i class="pi pi-copy" style="font-size: 1rem"></i>
            </button>
          </div>
          <button>
            <img
              :src="require('@/assets/images/account/apple.png')"
              alt="copy"
              class="w-6"
            />
          </button>
        </div>
      </div>
      <div class="flex flex-col">
        <span class="text-mutedblack">邮箱</span>
        <span class="text-[24px] text-black">198***@qq.com</span>
      </div>
      <div class="flex flex-col">
        <div class="flex gap-2 items-center">
          <span class="text-mutedblack">身份认证</span>
          <i class="pi pi-chevron-right" style="font-size: 0.8rem"></i>
        </div>
        <div class="flex gap-2 items-center">
          <img
            :src="require('@/assets/images/account/security.png')"
            alt="security"
            class="w-6 h-6"
          />
          <span class="text-[22px] text-black">已认证</span>
        </div>
      </div>
      <div class="flex flex-col">
        <div class="flex gap-2 items-center">
          <span class="text-mutedblack">国家/地区</span>
          <i class="pi pi-chevron-right" style="font-size: 0.8rem"></i>
        </div>
        <div class="flex gap-2 items-center">
          <span class="text-[22px] text-black">中国</span>
        </div>
      </div>
      <div class="flex flex-col">
        <div class="flex gap-2 items-center">
          <span class="text-mutedblack">手续费等级</span>
          <i class="pi pi-chevron-right" style="font-size: 0.8rem"></i>
        </div>
        <div class="flex gap-2 items-center">
          <span class="text-[22px] text-black">Level 1</span>
        </div>
      </div>
    </div>
    <div
      class="w-[140px] h-12 border rounded-full border-[#D9D9D9] gap-2 flex justify-center items-center"
    >
      <i class="pi pi-user" style="font-size: 1.4rem"></i>
      <span class="text-[18px] text-black">查看资料</span>
    </div>
  </div>
</template>
<script>
export default {
  name: "PersonalInfo",
  data() {
    return {};
  },
};
</script>
