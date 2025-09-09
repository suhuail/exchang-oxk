<template>
  <div class="relative w-32 h-32">
    <img :src="require('@/assets/images/account/avatar.png')" alt="security" />
    <button
      class="absolute w-10 h-10 rounded-full flex justify-center items-center bg-white bottom-0 right-0 border"
    >
      <img
        :src="require('@/assets/images/account/edit.png')"
        alt="edit"
        class="w-4 h-4"
      />
    </button>
  </div>
</template>
<script>
export default {
  name: "PersonalAvatar",
  data() {
    return {};
  },
  components: {},
};
</script>
