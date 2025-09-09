<template>
  <div class="w-full flex flex-col">
    <p class="text-[24px] font-bold pb-6">账号管理</p>

    <div class="w-full p-4 flex justify-between items-center">
      <div class="flex gap-3">
        <img
          src="@/assets/images/account/icon12.png"
          alt="security"
          class="w-8 h-8"
        />
        <div class="flex flex-col gap-1">
          <p class="text-black text-[20px]">冻结账号</p>
          <p class="text-mutedblack">
            您的账号将暂时冻结，如需解冻请先重新登录
          </p>
        </div>
      </div>
      <div class="flex items-center text-[15px] gap-2">
        <button class="font-medium">
          <i class="pi pi-chevron-right"></i>
        </button>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "AccountManagement",
  data() {
    return {};
  },
  components: {},
};
</script>
