<!-- 布局入口 -->
<template>
  <div class="app-box">
    <div class="box-view">
      <!-- left -->
      <div class="left-view">
        <div
          class="menu-list"
          :class="type == 'security' ? 'menu-active-color' : ''"
          @click="goRouter('/my/security', 'security')"
        >
          <img
            src="../../assets/newImages/icon-image/personal-menu/account-security.png"
          />
          <span>{{ $t("message.user.zhanghuanquan") }}</span>
        </div>
        <div
          class="menu-list"
          :class="type == 'universal' ? 'menu-active-color' : ''"
          @click="goRouter('/my/universal', 'universal')"
        >
          <img
            src="../../assets/newImages/icon-image/personal-menu/universal.png"
          />
          <span>{{ $t("message.user.tongyong") }}</span>
        </div>
        <div
          class="menu-list"
          :class="type == 'helpCenter' ? 'menu-active-color' : ''"
          @click="goRouter('/my/helpCenter', 'helpCenter')"
        >
          <img
            src="../../assets/newImages/icon-image/personal-menu/help-center.png"
          />
          <span>{{ $t("message.user.bangzhuzhongxin") }}</span>
        </div>

        <div
          class="menu-list"
          :class="type == 'announcement' ? 'menu-active-color' : ''"
          @click="goRouter('/my/announcement', 'announcement')"
        >
          <img
            src="../../assets/newImages/icon-image/personal-menu/notice.png"
          />
          <span>{{ $t("message.user.gonggaozhongxin") }}</span>
        </div>
      </div>
      <!-- right -->
      <div class="right-view">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      type: "security",
    };
  },
  mounted() {
    this.type = this.$route.query.type;
    console.log(this.type);
  },
  methods: {
    goRouter(parmas, type) {
      this.$router.push(parmas);
      this.type = type;
    },
  },
};
</script>
