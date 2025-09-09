<template>
  <div class="w-full flex flex-col">
    <p class="text-[24px] font-bold pb-6">验证方式</p>

    <div
      v-for="(item, index) in verifications"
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
  name: "Verification",
  data() {
    return {
      verifications: [
        {
          icon: require("@/assets/images/account/icon6.png"),
          title: "手机验证",
          description: "通过短信或语音通话获取验证码，进行资产管理等操作",
          value: "***609",
          actionText: "修改手机号",
        },
        {
          icon: require("@/assets/images/account/icon7.png"),
          title: "邮箱验证",
          description: "通过邮箱获取验证码，用于登录等功能",
          value: "198***@qq.com",
          actionText: "更改邮箱",
        },
        {
          icon: require("@/assets/images/account/icon8.png"),
          title: "登录密码",
          description: "通过设置登录密码，您将可以使用账号和登录密码直接登录",
          value: "******",
          actionText: "更换密码",
        },
      ],
    };
  },
  components: {},
};
</script>
