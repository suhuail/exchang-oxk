<template>
  <main class="account-page">
    <div class="header">
      <div class="nav">
        <div
          v-for="item of ['C2C买币','快捷交易','大宗交易']"
          :key="item"
          class="item"
        >
          {{ item }}
        </div>
      </div>
      <div class="nav">
        <div class="item">订单</div>
        <div class="item action">个人中心</div>
        <div class="item">
          更多
          <img
            style="width: 25px;height: 25px;"
            src="~@/assets/images/account/more.png"
          />
        </div>
        <div class="item">
          <i class="el-icon-search"></i>
        </div>
      </div>
    </div>
    <router-view></router-view>
  </main>
</template>
<script>
export default {
  name: "AccountIndex",
  data() {
    return {

    };
  },
  created() {
  },
  methods: {

  },
};
</script>
<style scoped lang="css">
.account-page .header {
  z-index: 1;
  position: relative;
  box-shadow: 0px 4px 4px 0px #0000000D;


  background-color: #FFFFFF;
  padding: 15px 149px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.account-page .header .nav {
  display: flex;
  align-items: center;
  gap: 20px;
}
.account-page .header .nav .item{
  font-family: PingFang HK;
  font-weight: 400;
  font-size: 22px;
  line-height: 100%;
  letter-spacing: 0%;
  text-align: center;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: 14px;
  color: #929292;
  position: relative;
  cursor: pointer;
}
.account-page .header .nav .item:hover{
  color: #000000;
}
.account-page .header .nav .item.action{
  color: #000000;
}
.account-page .header .nav .item.action::after{
  content: "";

  position: absolute;
  width: 100%;
  bottom: -16px;
  height: 3px;
  background-color: #000000;
}
.account-page .header .nav .item i{
  color: #929292 !important;
}
</style>
