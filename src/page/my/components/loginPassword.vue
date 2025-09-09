<template>
  <div>
    <el-dialog
      :title="$t('message.user.xiugaidenglumima')"
      :visible.sync="visible"
      :close-on-click-modal="false"
      @close="handClose"
      width="40%"
      center
    >
      <div>
        <div class="margin-bottom10">{{ $t("message.user.xinmima") }}</div>
        <div class="css-13xytqh" style="margin-bottom: 15px">
          <el-input
            :placeholder="$t('message.user.qsr_xinmima')"
            show-password
            clearable
            type="text"
            class="rest3"
            v-model="newPassword"
          >
          </el-input>
          <div class="bn-input-suffix css-vurnku">
            <div class="css-1gkkq18"></div>
          </div>
        </div>
        <div class="margin-bottom10">
          {{ $t("message.user.querenxinmima") }}
        </div>
        <div class="css-13xytqh" style="margin-bottom: 15px">
          <el-input
            :placeholder="$t('message.user.qingquerenxinmima')"
            show-password
            clearable
            type="text"
            class="rest3"
            v-model="confirmPassword"
          >
          </el-input>
          <div class="bn-input-suffix css-vurnku">
            <div class="css-1gkkq18"></div>
          </div>
        </div>
        <div class="margin-bottom10">
          <el-radio-group v-model="selectRadio" @change="changeRadio">
            <el-radio :label="3">{{
              $t("message.user.gugeyanzhengqi")
            }}</el-radio>
            <el-radio :label="2">{{
              $t("message.user.youxiangyanzheng")
            }}</el-radio>
            <el-radio :label="1">{{
              $t("message.user.shoujiyanzheng")
            }}</el-radio>
          </el-radio-group>
        </div>

        <div v-if="selectRadio == 3" style="margin-top: 15px">
          <div class="css-13xytqh" style="margin-bottom: 15px">
            <el-input
              :placeholder="$t('message.user.qsr_gugeyanzhengqi6wei')"
              clearable
              type="text"
              class="rest3"
              v-model.trim="googleCodeNum"
            >
            </el-input>
            <div class="bn-input-suffix css-vurnku">
              <div class="css-1gkkq18"></div>
            </div>
          </div>
          <div v-if="selectRadio == 3 && showGoogle != ''">
            {{ $t("message.user.qsr_gugeyanzhengqi") }}{{ showGoogle
            }}{{ $t("message.user.6weiyanzhengma") }}
          </div>
        </div>

        <div
          class="css-1fymml5"
          v-if="selectRadio == 2 || selectRadio == 1"
          style="margin-top: 15px"
        >
          <div
            class="bn-tooltip-box css-1yof1af"
            data-popper-reference-hidden="false"
            data-popper-escaped="false"
            data-popper-placement="right-start"
            style="
              position: absolute;
              left: 392px;
              top: -22px;
              transition: opacity 120ms ease-in-out 0s,
                transform 120ms ease-in-out 0s;
              opacity: 0;
              transform: translate3d(6px, 0px, 0px);
              visibility: hidden;
            "
          >
            <i class="gap-fill"></i>
          </div>
          <div class="css-13xytqh margin-bottom10">
            <el-input
              :placeholder="$t('message.user.qsr_6weiyanzhengma')"
              clearable
              type="text"
              class="rest3"
              value=""
              v-model.trim="verifcodeNum"
            >
              <el-button
                slot="append"
                @click="getVerifcode"
                :disabled="isDisabaled"
                >{{ VeriCode }}</el-button
              >
            </el-input>
          </div>
          <div v-if="selectRadio == 2 && showEmail != ''">
            {{ $t("message.user.shuruyouxianghao") }}{{ showEmail
            }}{{ $t("message.user.6weiyanzhengma") }}
          </div>
          <div v-if="selectRadio == 1 && showPhone != ''">
            {{ $t("message.user.shurushoujihao") }}{{ showPhone
            }}{{ $t("message.user.6weiyanzhengma") }}
          </div>
        </div>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="confirmBtn">{{
          $t("message.user.queding")
        }}</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import Axios from "@/api/login/login";
export default {
  props: {
    isShowLoginPassword: {
      // 弹窗是否展示
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      newPassword: "",
      confirmPassword: "",
      email: "",
      googleCodeNum: "", //谷歌验证码
      verifcodeNum: "", //邮箱或手机验证码
      VeriCode: this.$t("message.user.queding"),
      isDisabaled: false,
      selectRadio: 3,
      phoneInfo: "",
      emailInfo: "",
      googleInfo: "",
      showEmail: "",
      showPhone: "",
      showGoogle: "",
    };
  },
  computed: {
    visible: {
      get() {
        return this.isShowLoginPassword;
      },
      set(val) {
        this.$emit("update:isShowLoginPassword", false);
      },
    },
  },
  mounted() {
    if (this.$store.state.token) {
      this.getVerify();
    }
  },
  methods: {
    getVerify() {
      this.$fetch("api/user!getVerifTarget.action", {
        verifcode_type: this.selectRadio,
      }).then((res) => {
        this.phoneInfo = res.data.phone;
        this.emailInfo = res.data.email;
        this.googleInfo = res.data.google_auth_secret;
        //打*显示的
        if (this.selectRadio == 2 && this.emailInfo) {
          let arremail = this.emailInfo.split("@");
          this.showEmail =
            this.emailInfo.substring(0, 3) + "*****" + "@" + arremail[1];
        }

        if (this.selectRadio == 1 && this.phoneInfo) {
          this.showPhone = this.phoneInfo.replace(
            this.phoneInfo.substr(3, 4),
            "****"
          );
        }

        if (this.selectRadio == 3 && this.googleInfo) {
          this.showGoogle = this.googleInfo.replace(
            this.googleInfo.substr(3, 4),
            "****"
          );
        }
      });
    },
    //获取验证码
    getVerifcode() {
      this.isDisabaled = true;
      this.VeriCode = 60;
      clearInterval(timer);
      let timer = setInterval(() => {
        this.VeriCode--;
        if (this.VeriCode == 0) {
          this.isDisabaled = false;
          clearInterval(timer);
          this.VeriCode = this.$t("message.user.fasongyanzhengma");
        }
      }, 1000);

      Axios.getVeriCode({
        target: this.selectRadio == 2 ? this.emailInfo : this.phoneInfo,
        areacode: "",
      }).then((res) => {
        if (res.code == "0") {
          this.$message.success(
            this.$t("message.user.yanzhengmafasongchenggong")
          );
        }
      });
    },
    confirmBtn() {
      if (this.newPassword != this.confirmPassword) {
        this.$message.error(this.$t("message.user.liangcimimabuyizhi"));
        return;
      }

      if (this.confirmPassword && (this.googleCodeNum || this.verifcodeNum)) {
        this.$fetch("api/user!updatepsw.action", {
          password: this.confirmPassword,
          verifcode_type: this.selectRadio,
          verifcode:
            this.selectRadio == 3 ? this.googleCodeNum : this.verifcodeNum,
        }).then((res) => {
          if (res.code == "0") {
            this.$message.success(
              this.$t("message.user.xiugaichenggong_qcxdl")
            );
            Axios.loginOut().then((res) => {
              if (res.code == "0") {
                localStorage.clear();
                this.$router.push("/login");
              }
            });
          }
        });
      } else {
        this.$message.warning(this.$t("message.login.qsr_wanzhengdexinxi"));
      }
    },
    handClose() {
      this.newPassword = "";
      this.verifcodeNum = "";
    },
    changeRadio() {
      this.getVerify();
    },
  },
};
</script>

<style scoped>
@import url("../../../assets/login/register.css");
@import url("../../../assets/golab.css");
.el-input--suffix >>> .el-input__inner {
  padding-right: 30px;
  outline: none;
  border: none;
}

.margin-bottom10 {
  margin-bottom: 10px;
}
</style>
