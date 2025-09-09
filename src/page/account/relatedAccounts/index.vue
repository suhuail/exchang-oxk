<template>
  <main class="related-accounts-page w-[1630px] mx-auto mt-[59px]">
    <div class="w-[593px] flex flex-col">
      <div class="flex items-center gap-[13px] text-[20px]">
        <span class="text-[#929292]">总览</span>
        <i class="el-icon-arrow-right text-[#000000]"></i>
        <span class="text-[#000000]">关联账号</span>
      </div>
      <div class="flex flex-col mt-[167px]">
        <span class="text-[30px] font-medium">关联账号</span>
        <span class="text-[18px] text-[#929292]"
          >绑定社交账号或钱包，一键登录</span
        >
        <div
          class="flex items-center py-[28.5px] border-b border-[#D9D9D9] justify-between"
        >
          <div class="flex items-center">
            <img
              class="w-[34px] h-[34px]"
              src="~@/assets/images/account/google.png"
            />
            <span class="text-[20px]">Google</span>
          </div>
          <a class="cursor-pointer text-[15px] text-[#4285F4] font-medium"
            >去绑定</a
          >
        </div>

        <div
          class="flex items-center py-[28.5px] border-b border-[#D9D9D9] justify-between"
        >
          <div class="flex items-center">
            <img
              class="w-[34px] h-[34px]"
              src="~@/assets/images/account/苹果.png"
            />
            <span class="text-[20px]">Apple</span>
          </div>
          <a class="cursor-pointer text-[15px] text-[#4285F4] font-medium"
            >去绑定</a
          >
        </div>

        <div class="flex items-center py-[28.5px] justify-between">
          <div class="flex items-center">
            <img
              class="w-[34px] h-[34px]"
              src="~@/assets/images/account/telegram.png"
            />
            <span class="text-[20px]">Telegram</span>
          </div>
          <a class="cursor-pointer text-[15px] text-[#4285F4] font-medium"
            >去绑定</a
          >
        </div>

        <div
          class="flex items-center py-[28.5px] justify-between border-b border-[#D9D9D9]"
        >
          <span class="font-semibold text-[20px]">钱包</span>
        </div>

        <div class="flex items-center py-[28.5px] justify-between">
          <div class="flex items-center">
            <img
              class="w-[34px] h-[34px]"
              src="~@/assets/images/account/钱包.png"
            />
            <span class="text-[20px]">Web3 钱包</span>
          </div>
          <a class="cursor-pointer text-[15px] text-[#4285F4] font-medium"
            >去绑定</a
          >
        </div>
      </div>
    </div>
  </main>
</template>
<script>
export default {
  name: "AccountEditEmail",
  components: {},
  data() {
    return {};
  },
  created() {},
  methods: {},
};
</script>
<style scoped lang="css"></style>
