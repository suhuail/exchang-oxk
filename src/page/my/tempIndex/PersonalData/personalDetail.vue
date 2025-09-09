<template>
  <div class="flex-1 flex flex-col">
    <div class="w-full flex flex-col gap-4">
      <div class="w-full flex flex-col">
        <p class="text-[24px] font-bold">个人信息</p>
        <div class="w-full grid grid-cols-[2fr_5fr_3fr] text-[18px] py-6">
          <p class="text-black">昵称</p>
          <p class="text-mutedblack">188***@qq.com</p>
          <div class="flex justify-end">
            <button class="border border-[#D9D9D9] px-5 py-1 rounded-full">
              编辑
            </button>
          </div>
        </div>
        <div
          class="w-full grid grid-cols-[2fr_5fr_3fr] text-[18px] py-6 border-t"
        >
          <p class="text-black">UID</p>
          <p class="text-mutedblack">638762887049567494</p>
          <div class="flex justify-end">
            <button class="border border-[#D9D9D9] px-5 py-1 rounded-full">
              复制
            </button>
          </div>
        </div>
      </div>
      <div class="w-full flex flex-col">
        <p class="text-[24px] font-bold">验证信息</p>
        <div class="w-full grid grid-cols-[2fr_5fr_3fr] text-[18px] py-6">
          <p class="text-black">身份认证</p>
          <div class="flex gap-2 items-center">
            <img
              :src="require('@/assets/images/account/security.png')"
              alt="security"
              class="w-6 h-6"
            />
            <p class="text-mutedblack">已认证</p>
          </div>
          <div class="flex justify-end">
            <button class="border border-[#D9D9D9] px-5 py-1 rounded-full">
              查看详情
            </button>
          </div>
        </div>
        <div
          class="w-full grid grid-cols-[2fr_5fr_3fr] text-[18px] py-6 border-t"
        >
          <p class="text-black">国家/地区</p>
          <p class="text-mutedblack">中国</p>
          <div class="flex justify-end">
            <button class="border border-[#D9D9D9] px-5 py-1 rounded-full">
              查看详情
            </button>
          </div>
        </div>
      </div>
      <div class="w-full flex flex-col">
        <p class="text-[24px] font-bold">账户详情</p>
        <div class="w-full grid grid-cols-[2fr_5fr_3fr] text-[18px] py-6">
          <p class="text-black">邮箱</p>
          <p class="text-mutedblack">188***@qq.com</p>
          <div class="flex justify-end">
            <button class="border border-[#D9D9D9] px-5 py-1 rounded-full">
              编辑
            </button>
          </div>
        </div>
        <div
          class="w-full grid grid-cols-[2fr_5fr_3fr] text-[18px] py-6 border-t"
        >
          <p class="text-black">手机</p>
          <p class="text-mutedblack">****772</p>
          <div class="flex justify-end">
            <button class="border border-[#D9D9D9] px-5 py-1 rounded-full">
              编辑
            </button>
          </div>
        </div>
        <div
          class="w-full grid grid-cols-[2fr_5fr_3fr] text-[18px] py-6 border-t"
        >
          <p class="text-black">手续费等级</p>
          <p class="text-mutedblack">--</p>
          <div class="flex justify-end">
            <button class="border border-[#D9D9D9] px-5 py-1 rounded-full">
              去绑定
            </button>
          </div>
        </div>
        <div
          class="w-full grid grid-cols-[2fr_5fr_3fr] text-[18px] py-6 border-t"
        >
          <p class="text-black">关联账号</p>
          <p class="text-mutedblack">Level 1</p>
          <div class="flex justify-end">
            <button class="border border-[#D9D9D9] px-5 py-1 rounded-full">
              查看详情
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "PersonalDetail",
  data() {
    return {};
  },
  components: {},
};
</script>
