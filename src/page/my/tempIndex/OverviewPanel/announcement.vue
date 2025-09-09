<template>
  <div class="w-full border border-[#D9D9D9] rounded-[5px] py-5 px-7">
    <div class="w-full flex flex-col gap-2">
      <div class="w-full flex justify-between px-2">
        <p class="text-[32px] font-[500]">公告</p>
        <div class="flex flex items-center gap-1">
          <a href="#" class="text-[22px]">更多</a>
          <i class="pi pi-chevron-right" />
        </div>
      </div>
      <div class="w-full flex flex-col">
        <div
          :key="index"
          v-for="(item, index) in accounceList"
          class="w-full border-t border-[#929292] px-2 py-4 flex flex-col gap-2"
        >
          <p class="text-mutedblack">{{ item.date }}</p>
          <p class="text-black text-[18px]">{{ item.title }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "Announcement",
  data() {
    return {
      accounceList: [
        {
          date: "2025/01/08",
          title: "欧易关于上线 DUCK(DuckChain)现货交易的公告",
        },
        {
          date: "2025/01/07",
          title: "欧易关于 SONIC 杠杆交易、永续合约及简单赚币上线的公告",
        },
        {
          date: "2025/01/07",
          title: "欧易关于 PHA 置换的公告",
        },
        {
          date: "2025/01/03",
          title: "欧易关于 BI0 杠杆交易、永续合约及简单赚币上线的公公告",
        },
      ],
    };
  },
};
</script>
