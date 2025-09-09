<template>
  <div>
    <el-dialog
      :title="$t('message.user.gugeyanzhengqi') + $t('message.user.bangding')"
      :visible.sync="visible"
      :close-on-click-modal="false"
      @close="handClose"
      width="40%"
      center
    >
      <div>
        <div class="code-box">
          <div style="border: 1px solid #e5e5e5">
            <img class="code-img" :src="google_auth_url" alt="QR code" />
          </div>
          <div style="margin-left: 30px; margin-top: 40px">
            <div>
              <b id="copyInner" class="font-size18">{{ google_auth_secret }}</b>
              <i
                class="el-icon-refresh-right font-size24"
                style="color: rgb(29, 145, 255); margin-left: 8px"
                @click="refreshBtn"
              ></i>
            </div>
            <div class="margin-top-bottom10 linght-grey-color">
              ({{ $t("message.user.chang15") }})
            </div>
            <button class="copy-btn" @click="copyBtn">
              {{ $t("message.user.fuzhi") }}
            </button>
          </div>
        </div>
        <div class="num-content">
          <span
            style="position: relative; top: 30px; margin-right: 10px"
            class="font-size16 font-bold"
            >{{ $t("message.user.gugeyanzhengma") }}</span
          >
          <security-code @returnresult="returnresult"></security-code>
        </div>
        <div class="illustrate">
          <div>
            <b>{{ $t("message.user.gugeyanzhengma") }}</b>
            <p>{{ $t("message.user.chang16") }}</p>
            <p>{{ $t("message.user.chang17") }}</p>
          </div>
          <div>
            <b>{{ $t("message.user.chang18") }}</b>
            <p>{{ $t("message.user.chang19") }}</p>
            <p>{{ $t("message.user.chang20") }}</p>
          </div>
        </div>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="confirmBtn">{{
          $t("message.user.bangding")
        }}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import securityCode from "../../../components/securityCode.vue";
export default {
  components: { securityCode },
  props: {
    isShowGoogle: {
      // 弹窗是否展示
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      google_auth_secret: "", //谷歌验证器密钥
      google_auth_url: "", //图片URL地址
      google_auth_bind: "", //是否已绑定：1/绑定；0/未绑定
      //验证码
      code: "",
    };
  },
  computed: {
    visible: {
      get() {
        return this.isShowGoogle;
      },
      set(val) {
        this.$emit("update:isShowGoogle", false);
      },
    },
  },
  mounted() {
    if (this.$store.state.token) {
      this.getGoogleInfo();
    }
  },
  methods: {
    returnresult(data) {
      this.code = data;
    },
    //获取谷歌绑定的信息
    getGoogleInfo() {
      this.$fetch("api/googleauth!get.action").then((res) => {
        this.google_auth_secret = res.data.google_auth_secret;
        this.google_auth_url = res.data.google_auth_url;
        this.google_auth_bind = res.data.google_auth_bind;
      });
    },
    refreshBtn() {
      this.getGoogleInfo();
    },
    //绑定
    confirmBtn() {
      if (this.code) {
        this.$fetch("api/googleauth!bind.action", {
          secret: this.google_auth_secret,
          code: this.code,
        }).then((res) => {
          if (res.data.google_auth_bind == true) {
            this.$message.success(this.$t("message.user.bangdingchenggong"));
            this.$parent.getUserInfo();
            this.code = "";
          } else {
            this.$message.success(
              this.$t("message.user.yanzhengmacuowu_sxcxsm")
            );
          }
        });
      } else {
        this.$message.warning(this.$t("message.user.qsr_yanzhengma"));
      }
    },
    //复制密钥
    copyBtn() {
      const range = document.createRange();
      range.selectNode(document.getElementById("copyInner"));
      const selection = window.getSelection();
      if (selection.rangeCount > 0) selection.removeAllRanges();
      selection.addRange(range);
      document.execCommand("copy");
      this.$message.success(this.$t("message.user.fuzhichenggong"));
    },
    handClose() {
      this.code = "";
    },
  },
};
</script>

<style scoped>
.code-box {
  display: flex;
  /* text-align:center; */
}

.code-box > div {
  flex-direction: row;
  font-size: 15px;
}

.num-content {
  display: flex;
  margin-top: 15px;
}

.num-content > p {
  font-size: 15px;
  margin-right: 10px;
}

.input-num-style {
  width: 40px;
  height: 40px;
  border: 1px solid #e5e5e5;
  text-align: center;
  font-size: 16px;
  font-weight: bold;
  border-radius: 3px;
  margin-right: 15px;
}

.illustrate {
  border: 1px solid #e5e5e5;
  padding: 15px;
  margin-top: 25px;
  border-radius: 3px;
}

.illustrate > div:nth-child(1) {
  margin-bottom: 30px;
}

.illustrate > div > p {
  line-height: 20px;
}

.code-img {
  width: 200px;
  height: 200px;
}

.copy-btn {
  border: 1px solid rgb(29, 145, 255);
  outline: none;
  color: rgb(29, 145, 255);
  background-color: transparent;
  width: 150px;
  height: 36px;
  line-height: 36px;
  text-align: center;
  margin-left: 10px;
  margin-top: 15px;
  cursor: pointer;
}
</style>
