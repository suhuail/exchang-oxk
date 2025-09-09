<template>
  <div class="w-full px-32">
    <div class="w-full flex gap-8 mt-12">
      <MainStatement />
    </div>
  </div>
</template>
<script>
import MainStatement from "./mainStatement";
export default {
  name: "CertificationReport",
  data() {
    return {};
  },
  components: {
    MainStatement,
  },
};
</script>
