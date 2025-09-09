<!-- 布局入口 -->
<template>
  <div class="app-box">
    <div class="box-view">
      <!-- left -->
      <div class="left-view">
        <div
          class="menu-list"
          :class="
            selectPath == '/order/contractHistoryOrder'
              ? 'menu-active-color'
              : ''
          "
          @click="goRouter('/order/contractHistoryOrder')"
        >
          <img
            src="../../assets/newImages/icon-image/order-menu/contract-history.png"
          />
          <span>{{ $t("message.user.heyuelishi") }}</span>
        </div>
        <div
          class="menu-list"
          :class="
            selectPath == '/order/financialHistory' ? 'menu-active-color' : ''
          "
          @click="goRouter('/order/financialHistory')"
        >
          <img
            src="../../assets/newImages/icon-image/order-menu/financial-history.png"
          />
          <span>{{ $t("message.user.licailishi") }}</span>
        </div>
        <div
          class="menu-list"
          :class="
            selectPath == '/order/changeRecord' ? 'menu-active-color' : ''
          "
          @click="goRouter('/order/changeRecord')"
        >
          <img
            src="../../assets/newImages/icon-image/order-menu/account-change.png"
          />
          <span>{{ $t("message.user.zhangbianjilu") }}</span>
        </div>
        <div
          class="menu-list"
          :class="
            selectPath == '/order/exchangeHistory' ? 'menu-active-color' : ''
          "
          @click="goRouter('/order/exchangeHistory')"
        >
          <img
            src="../../assets/newImages/icon-image/order-menu/exchange-history.png"
          />
          <span>{{ $t("message.user.duihuanlishi") }}</span>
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
      selectPath: "/order/contractHistoryOrder",
    };
  },
  mounted() {},
  methods: {
    goRouter(parmas) {
      this.$router.push(parmas);
      this.selectPath = parmas;
    },
  },
};
</script>
