<template>
  <div v-if="isShow">
    <div
      class="okui-transition-fade okui-dialog okui-tip-dialog okui-dialog-float okui-transition-fade-entered"
      style="transition-duration: 100ms; z-index: 10046"
    >
      <div
        class="okui-dialog-window okui-dialog-window-float bottom-align"
        style="width: 392px; position: absolute; top: -100px"
      >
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
            <div class="okui-dialog-tip-content">
              <div class="okui-dialog-tip-icon-bg warn-icon-bg">
                <i class="icon iconfont tip-icon iconexclamation warn-icon"></i>
              </div>
              <div class="tip-title-box">
                <div class="tip-title">{{$t('message.home.chexiaodangqianweituo')}}</div>
                <div class="tip-detail">
                  <div class="index-module__list--CsMNc">
                    <div class="index-module__listItem--b75hC">
                      <span class="index-module__itemLabel--ELoKf"
                        >{{$t('message.home.weituoleixing')}}</span
                      ><span class="index-module__itemValue--_cvt_"
                        >{{$t('message.home.xianjia')}} | {{$t('message.home.shijia')}}</span
                      >
                    </div>
                    <div class="index-module__listItem--b75hC">
                      <span class="index-module__itemLabel--ELoKf">{{$t('message.home.yewuxian')}}</span
                      ><span class="index-module__itemValue--_cvt_">{{$t('message.home.quanbu')}}</span>
                    </div>
                    <div class="index-module__listItem--b75hC">
                      <span class="index-module__itemLabel--ELoKf"
                        >{{$t('message.home.jiaoyipinzhong')}}</span
                      ><span class="index-module__itemValue--_cvt_">{{$t('message.home.quanbu')}}</span>
                    </div>
                  </div>
                </div>
              </div>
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
  name: "canceAll",
  data() {
    return {
      isShow: false,
    };
  },
  methods: {
    open() {
      this.isShow = !this.isShow;
    },
    submit() {
      Axios.cancelAll().then((res) => {
        if (res.code == "0") {
          this.$message({
            message: this.$t('message.home.chexiaochenggong'),
            type: "success",
          });
          this.open()
        //   this.$emit('getLis','PerpeContractVue')
           this.$parent.getList('PerpeContractVue');
        }
      });
    },
  },
};
</script>
<style scoped>
@import url("../../../assets/canceAlldiolag.css");
</style>
