<template>
  <main class="default-layout">
    <title-small></title-small>
    <router-view></router-view>
  </main>
</template>
<script>
import router from "../router";
import titleSmall from "../components/titleSmall.vue";
export default {
  name: "DefaultLayout",
  components: {
    titleSmall,
  },
  data() {
    return {};
  },
};
</script>
<style scoped lang="css">
.default-layout-header {
  padding: 17.5px 33.5px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #000000;
}
.default-layout-header .divider1 {
  background-color: #1a1a1a !important;
}

.default-layout-header .divider1 {
  background-color: #929292 !important;
}
.default-layout-header .left {
  display: flex;
  gap: 20px;
  align-items: center;
}
.default-layout-header .logo {
  width: 108px;
  height: 33px;
}
.default-layout-header .default-layout-header-nav {
  display: flex;
  align-items: center;
  gap: 30px;
}
.default-layout-header .default-layout-header-nav .item {
  display: flex;
  gap: 6px;
  align-items: center;
  color: #ffffff;
  font-family: PingFang HK;
  font-weight: 400;
  font-size: 18px;
  line-height: 100%;
  letter-spacing: 0%;
  text-transform: uppercase;
}
.default-layout-header .default-layout-header-nav .item img {
  width: 30px;
  height: 30px;
}
</style>
