<template>
  <div>
    <el-dialog
      :title="$t('message.user.youxiangbangding')"
      :visible.sync="visible"
      :close-on-click-modal="false"
      @close="handClose"
      width="40%"
      center
    >
      <div>
        <div class="css-13xytqh" style="margin-bottom: 15px">
          <el-input
            :placeholder="$t('message.user.qsr_youxiangdizhi')"
            clearable
            type="text"
            class="rest3"
            v-model="email"
          >
          </el-input>
          <div class="bn-input-suffix css-vurnku">
            <div class="css-1gkkq18"></div>
          </div>
        </div>
        <div class="css-hiy16i">
          <div class="css-vpcnym">
            <div class="css-1fymml5">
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
              <div class="css-13xytqh">
                <el-input
                  :placeholder="$t('message.user.qsr_yanzhengma')"
                  clearable
                  type="email"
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
                <div class="bn-input-suffix css-vurnku">
                  <div class="css-1gkkq18"></div>
                </div>
              </div>
            </div>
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
import Axios from "@/api/login/login";
export default {
  props: {
    isShow: {
      // 弹窗是否展示
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      email: "",
      verifcodeNum: "",
      VeriCode: this.$t("message.user.huoquyanzhengma"),
      isDisabaled: false,
    };
  },
  computed: {
    visible: {
      get() {
        return this.isShow;
      },
      set(val) {
        this.$emit("update:isShow", false);
      },
    },
  },
  mounted() {},
  methods: {
    //获取验证码
    getVerifcode() {
      if (this.email != "") {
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
          target: this.email,
          areacode: "",
        }).then((res) => {
          if (res.code == "0") {
            this.$message.success(
              this.$t("message.user.yanzhengmafasongchenggong")
            );
          }
        });
      } else {
        this.$message.error(this.$t("message.user.youxiangbunengweikong"));
      }
    },
    confirmBtn() {
      let emailReg = /^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/;
      if (!emailReg.test(this.email)) {
        this.$message.error(this.$t("message.user.qsr_zhengquedeyouxiang"));
        return;
      }

      let numReg = /^([0-9]\d*)$/;
      if (!numReg.test(this.verifcodeNum)) {
        this.$message.error(
          this.$t("message.user.yanzhengmazhinengshurushuzi")
        );
        return;
      }

      if (this.email && this.verifcodeNum) {
        this.$fetch("api/localuser!save_email.action", {
          email: this.email,
          verifcode: this.verifcodeNum,
        }).then((res) => {
          if (res.code == "0") {
            this.$message.success(this.$t("message.user.bangdingchenggong"));
            this.$parent.getUserInfo();
            this.email = "";
            this.verifcodeNum = "";
          }
        });
      } else {
        this.$message.warning(this.$t("message.login.qsr_wanzhengdexinxi"));
      }
    },
    handClose() {
      this.email = "";
      this.verifcodeNum = "";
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
</style>
