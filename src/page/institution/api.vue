<template>
  <div class="bg-black">
    <div class="relative h-[493px]">
      <div class="pl-[322px] pr-[340px] flex">
        <div class="flex-1 h-[417px]">
          <div class="flex h-full flex-col justify-center">
            <p class="text-[48px] font-medium text-white">欧易 API</p>
            <p class="text-[20px] text-[#929292]">让您发现未来的交易</p>
            <div class="flex gap-[10px] mt-[37px]">
              <button
                class="w-[265px] h-[62px] rounded-[70px] bg-white text-black text-[20px] flex items-center justify-center"
              >
                创建 API key
              </button>
              <button
                class="w-[265px] h-[62px] rounded-[70px] text-white text-[20px] flex items-center justify-center"
              >
                查看 API 文档
              </button>
            </div>
          </div>
        </div>
        <img
          src="/images/institution/api-main.png"
          alt="api"
          class="w-[689px] h-[417px]"
        />
      </div>
      <img src="/images/institution/grid.png" alt="api-bottom" class="w-full absolute bottom-0">
    </div>
  </div>
</template>
<script>
export default {
  name: "api",
};
</script>
<style scoped></style>
