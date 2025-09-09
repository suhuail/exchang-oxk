<!-- 布局入口 -->
<template>
  <div class="app-box">
    <div class="box-view">
      <!-- left -->
      <div class="left-view">
        <div
          class="menu-list"
          :class="
            selectPath == '/wallet/walletOverview' ? 'menu-active-color' : ''
          "
          @click="goRouter('/wallet/walletOverview')"
        >
          <img
            src="../../assets/newImages/icon-image/wallet-menu/wallet-overview.png"
          />
          <span>{{ $t("message.user.qianbaozonglan") }}</span>
        </div>
        <div
          class="menu-list"
          :class="selectPath == '/wallet/spot' ? 'menu-active-color' : ''"
          @click="goRouter('/wallet/spot')"
        >
          <img
            src="../../assets/newImages/icon-image/wallet-menu/spot-goods-account.png"
          />
          <span>{{ $t("message.user.xianhuozhanghu") }}</span>
        </div>
        <div
          class="menu-list"
          :class="
            selectPath == '/wallet/contractAccounts' ? 'menu-active-color' : ''
          "
          @click="goRouter('/wallet/contractAccounts')"
        >
          <img
            src="../../assets/newImages/icon-image/wallet-menu/contract-account.png"
          />
          <span>{{ $t("message.user.heyuezhanghu") }}</span>
        </div>
        <div
          class="menu-list"
          :class="
            selectPath == '/wallet/financialAccounts' ? 'menu-active-color' : ''
          "
          @click="goRouter('/wallet/financialAccounts')"
        >
          <img
            src="../../assets/newImages/icon-image/wallet-menu/financial-account.png"
          />
          <span>{{ $t("message.user.licaizhanghu") }}</span>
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
      selectPath: "/wallet/walletOverview",
    };
  },
  methods: {
    goRouter(parmas) {
      this.$router.push(parmas);
      this.selectPath = parmas;
      this.$emit("pathUrl", this.selectPath);
    },
  },
};
</script>
