<template>
  <div class="w-full px-32">
    <div class="w-full flex gap-8 mt-20">
      <MainStatement />
    </div>
  </div>
</template>
<script>
import MainStatement from "./mainStatement";
export default {
  name: "AccountStatement",
  data() {
    return {};
  },
  components: {
    MainStatement,
  },
};
</script>
