<template>
  <div>
    <div
      class="okui-transition-fade okui-dialog okui-dialog-float okui-transition-fade-entered"
      style="transition-duration: 100ms; z-index: 10014"
      v-if="isShow"
    >
      <div
        class="okui-dialog-window okui-dialog-window-float"
        style="min-height: 424px"
      >
        <div class="okui-dialog-title-container">
          <div class="okui-dialog-top-l okui-dialog-top-action-hidden">
            <i
              class="icon iconfont okui-dialog-top-action-hidden iconicn-left-arrow-glyph-sm-copy okui-dialog-b-btn"
            ></i>
          </div>
          <div class="okui-dialog-title-block">
            <span class="modal-title">{{$t('message.home.tiaozhengganggan')}}</span>
          </div>
          <div class="okui-dialog-top-r" @click="open">
            <i
              class="icon iconfont iconicn-close-outline-lg-copy okui-dialog-c-btn"
            ></i>
          </div>
        </div>
        <div id="scroll-box" class="okui-dialog-scroll-box">
          <div class="okui-dialog-container">
            <div class="trade-adjust-leverage-box">
              <div class="inst-name">
                <picture class="okui-image ccy-img-box ccy-icon"
                  ><div
                    class="okui-image-picture-sizer"
                    style="padding-top: 100%"
                  ></div>
                  <img
                    class="okui-image-layout okui-image-layout-responsive"
                    src="https://static.okx.com/cdn/oksupport/asset/currency/icon/btc.png?x-oss-process=image/format,webp"
                    alt="BTC-USD-SWAP" /></picture
                ><span class="name">{{symbol.toUpperCase()}}USD {{$t('message.home.yongxu')}}</span
                ><span class="margin-mode">{{$t('message.home.quancang')}}</span>
              </div>
              <div class="trade-lever-slider-box">
                <span class="label">{{$t('message.home.gangganbeishu')}}</span>
                <div class="okui-input input-md">
                  <div class="okui-input-box no-padding-right">
                    <input
                      inputmode="decimal"
                      step="1"
                      autocomplete="off"
                      max="9007199254740991"
                      min="0"
                      type="text"
                      class="okui-input-input"
                      autocapitalize="off"
                      autocorrect="off"
                      v-model="current_lever_rate"
                      disabled
                    />
                  </div>
                </div>
              </div>
              <div class="trade-lever-box-nodes">
                <div class="okui-tabsNew">
                  <div
                    :class="[
                      'okui-tabsNewItem',
                      'okui-tabs-pane',
                      'okui-tabs-pane-md',
                      'okui-tabs-pane-blue',
                      'okui-tabs-pane-underline',
                      'okui-tabs-pane-no-padding',
                      'okui-tabs-pane-underline-active',
                      'trade-lever-custom-item',
                      current_lever_rate == item
                        ? 'trade-lever-custom-active'
                        : '',
                    ]"
                    style="margin: 0 5px"
                    v-for="(item, index) in lever_rate"
                    @click="clickBtnTab(item)"
                    :key="index"
                  >
                    {{ item }}
                  </div>
                </div>
              </div>

              <div class="lever-msg-box"></div>
            </div>
          </div>
        </div>
        <div class="okui-dialog-footer-box">
          <div class="okui-dialog-btn-box layout-right" v-if="!existToken">
            <button
              type="button"
              class="okui-btn btn-sm btn-fill-primary block dialog-btn"
              @click="jumpChange"
            >
              <span class="btn-content">{{$t('message.home.dengluhougenggai')}}</span>
            </button>
          </div>
          <div class="okui-dialog-btn-box layout-right" v-else>
            <button
              type="button"
              class="okui-btn btn-sm btn-outline-secondary dialog-btn double-btn"
            >
              <span class="btn-content" @click="open">{{$t('message.home.quxiao')}}</span></button
            ><button
              type="button"
              class="okui-btn btn-sm btn-fill-primary dialog-btn double-btn"
            >
              <span class="btn-content" @click="open">{{$t('message.home.queren')}}</span>
            </button>
          </div>
        </div>
        <div
          class="okui-loader okui-loader-mask"
          style="z-index: 1"
          v-if="false"
        >
          <div class="okui-loader">
            <div
              class="okui-loader-spin okui-loader-spin-md okui-loader-spin-primary"
            ></div>
          </div>
          <div class="okui-loader-mask-text"></div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { mapGetters } from "vuex";
export default {
  name: "leverDialog",
  props: {
    current_lever_rate: {
      type: String,
      default:'1.00X'
    },
    symbol:{
      type:String,
      default:'--'
    },
    lever_rate: {
      type: Array,
      default: function () {
        return ['1.00X'];
      },
    },
  },
  computed: {
    ...mapGetters(["existToken"]),
  },
  mounted() {
    this.indexLever = this.current_lever_rate;
  },
  methods: {
    jumpChange(){
      this.$router.push('/login')
    },
    clickBtnTab(val) {
      if (this.existToken) {
        this.$emit("update:current_lever_rate", val);
      }else{
        return
      }
    },
    open() {
      this.isShow = !this.isShow;
    },
  },
  data() {
    return {
      isShow: false,
      indexLever: undefined,
    };
  },
};
</script>
<style scoped>
@import url("../../../assets/leverDialog.css");
</style>
