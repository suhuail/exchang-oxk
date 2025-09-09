<template>
  <div class="w-full px-32">
    <div class="w-full p-8">
      <HeaderSection />
      <hr class="w-full my-12" />
      <MainSection />
    </div>
  </div>
</template>
<script>
import HeaderSection from "./headerSection";
import MainSection from "./mainSection";
export default {
  name: "ThirdPartyAuthentication",
  data() {
    return {};
  },
  components: {
    HeaderSection,
    MainSection,
  },
};
</script>
