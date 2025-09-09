<template>
  <div class="w-full flex flex-col">
    <p class="text-[24px] font-bold pb-6">高级安全设置</p>

    <div
      v-for="(item, index) in advancedSetting"
      :key="index"
      :class="[
        'w-full p-4 flex justify-between items-center ',
        index !== 0 && 'border-t',
      ]"
    >
      <div class="flex gap-3">
        <img :src="item.icon" alt="security" class="w-8 h-8" />
        <div class="flex flex-col gap-1">
          <p class="text-black text-[20px]">{{ item.title }}</p>
          <p class="text-mutedblack">
            {{ item.description }}
          </p>
        </div>
      </div>
      <div class="flex items-center text-[15px] gap-2">
        <span class="text-mutedblack">{{ item.value }}</span>
        <button class="text-[#4285F4] font-medium">
          {{ item.actionText }}
        </button>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "AdvancedSetting",
  data() {
    return {
      advancedSetting: [
        {
          icon: require("@/assets/images/account/icon9.png"),
          title: "设备管理",
          description: "管理并查看最近的登录活动和设备信息",
          value: "",
          actionText: "管理",
        },
        {
          icon: require("@/assets/images/account/icon10.png"),
          title: "防钓鱼码",
          description: "给来自欧易的邮件添加一组独特代码以便识别",
          value: "g****",
          actionText: "管理",
        },
        {
          icon: require("@/assets/images/account/icon11.png"),
          title: "交易权限",
          description: "设置可交易的市场类型和币种",
          value: "已关闭",
          actionText: "开启",
        },
      ],
    };
  },
  components: {},
};
</script>
