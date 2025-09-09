<template>
  <div class="w-4/5 px-32">
    <div class="w-full p-8">
      <p class="text-[32px] font-bold">个人资料</p>
      <div class="w-full flex gap-16 mt-14">
        <PersonalAvatar />
        <PersonalDetail />
      </div>
    </div>
  </div>
</template>
<script>
import PersonalAvatar from "./personalAvatar";
import PersonalDetail from "./personalDetail";
export default {
  name: "PersnoalData",
  data() {
    return {};
  },
  components: {
    PersonalAvatar,
    PersonalDetail,
  },
};
</script>
