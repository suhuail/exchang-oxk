<!-- components/SocialLoginButton.vue -->
<template>
  <div class="flex flex-col gap-1 items-center">
    <button class="rounded-full border border-[#D9D9D9] p-2">
      <img :src="iconSrc" :alt="label" class="w-9 h-9" />
    </button>
    <span class="text-mutedblack">{{ label }}</span>
  </div>
</template>

<script>
export default {
  name: "SocialLoginButton",
  data() {
    return {};
  },
  props: {
    iconSrc: String,
    label: String,
  },
};
</script>
