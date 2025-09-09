<template>
  <div class="w-full flex-col border-b items-center border-black/5 pt-4 px-32">
    <div class="flex items-center text-[22px] font-bold gap-10">
      <p
        v-for="tab in tabs"
        :key="tab.name"
        @click="activeTab = tab.name"
        :class="[
          'pb-6 cursor-pointer',
          activeTab === tab.name
            ? 'border-b-[3px] border-black text-black'
            : 'border-b border-black text-gray-500',
        ]"
      >
        {{ tab.label }}
        <span
          v-if="tab.badge"
          class="ml-2 rounded-[5px] bg-[#B9F547] px-[5px] py-[3px] text-sm"
        >
          {{ tab.badge }}
        </span>
      </p>
    </div>
  </div>
</template>
<script>
export default {
  name: "TabPanel",
  data() {
    return {
      activeTab: "overview",
      tabs: [
        { name: "overview", label: "总览" },
        { name: "profile", label: "个人资料" },
        { name: "security", label: "安全中心", badge: "New" },
        { name: "identity", label: "身份认证" },
        { name: "preference", label: "偏好设置" },
        { name: "subaccounts", label: "子账户" },
        { name: "api", label: "API" },
        { name: "auth", label: "第三方授权管理" },
      ],
    };
  },
};
</script>
