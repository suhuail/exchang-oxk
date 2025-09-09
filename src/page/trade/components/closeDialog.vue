<template>
  <div v-if="isShow">
    <div
      class="okui-transition-fade okui-dialog market-close-dialog okui-tip-dialog okui-dialog-float okui-transition-fade-entered"
      style="transition-duration: 100ms; z-index: 10053"
    >
      <div class="okui-dialog-window okui-dialog-window-float bottom-align">
        <div
          class="okui-dialog-top-l okui-dialog-top-action-fixed okui-dialog-top-action-hidden"
        >
          <i
            class="icon iconfont okui-dialog-top-action-hidden iconicn-left-arrow-glyph-sm-copy okui-dialog-b-btn"
          ></i>
        </div>
        <div class="okui-dialog-top-r okui-dialog-top-action-fixed">
          <i
            class="icon iconfont iconicn-close-outline-lg-copy okui-dialog-c-btn"
            @click="open"
          ></i>
        </div>
        <div id="scroll-box" class="okui-dialog-scroll-box">
          <div class="okui-dialog-container">
            <div class="market-close-tip" style="text-align:center;">
              <span class="market-close-title"
                ><em class="close-all"
                  >{{$t('message.home.shijiaquanping')}}</em
                ></span
              >
            </div>
          </div>
        </div>
        <div class="okui-dialog-footer-box">
          <div class="okui-dialog-btn-box layout-full">
            <button
              type="button"
              class="okui-btn btn-sm btn-fill-primary dialog-btn"
              @click="submit"
            >
              <span class="btn-content">{{$t('message.home.queren')}}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import Axios from "@/api/perpetualContract/perpetualContract.js";
export default {
  name: "closeDialog",
  data() {
    return {
      isShow: false,
      obj: {},
    };
  },
  filters: {
    fliterDir(val) {
      if (val == "buy") {
        return this.$t('message.home.kaiduo');
      } else if (val == "sell") {
        return this.$t('message.home.kaikong');
      }
    },
    leverFilter(val) {
      var data = Number(val).toFixed(2);
      return data + "X";
    },
  },
  methods: {
    open(val) {
      this.obj = val;
      this.isShow = !this.isShow;
    },
    submit() {
      Axios.orderClose({order_no:this.obj.order_no}).then((res) => {
        if ((res.code == "0")) {
          this.$message({
            message: this.$t('message.home.pingcangchengong'),
            type: "success",
          });
          this.isShow=!this.isShow
          this.currentGetList("orders");
        }
      });
    },
  },
};
</script>
<style lang="css" scoped>
@import url("../../../assets/closeDialog.css");
</style>
