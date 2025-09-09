<!-- 重置密码 -->
<template>
  <div class="restpwd">
    <div id="wrap_app" class="css-155nz97">
      <div class="hidden-header-in-bnc css-1b9spv1">
        <div class="css-14rvj6w">
          <div class="css-ovbogu">
            <div id="header_global_js_wxgy34nj" class="css-1aac2e"></div>
          </div>
        </div>
      </div>
      <main class="main css-5oj4n">
        <div class="css-108ucgm">
          <div
            class="binance-row css-16kn2us rests1"
            style="margin-left: -12px; margin-right: -12px"
          >
            <div
              class="binance-col css-yyvsvt"
              style="padding-left: 12px; padding-right: 12px"
            >
              <div class="css-108ucgm">
                <div class="css-51cj2k"></div>
                <div class="title-area css-1j2ljp7">
                  <div class="css-o8qugr">
                    <div class="css-vurnku">
                      <div data-bn-type="text" class="css-1mzk4e3">
                        {{ $t("message.login.chongzhimima") }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="css-tmpver">
                <div class="css-jnetm1">
                  <div class="css-62gygx">
                    <div
                      class="css-ov54vn"
                      style="margin-bottom: 20px"
                      v-for="(val, index) in tabArr"
                      :key="index"
                    >
                      <div
                        :class="[
                          typeVal == index ? 'active' : '',
                          'css-1cahv52',
                        ]"
                        @click="changeTypeEmaPwd(index)"
                      >
                        {{ val }}
                      </div>
                    </div>
                  </div>
                  <div class="css-1bzb8nq"></div>
                  <div class="css-gnqbje"></div>
                </div>
                <div value="" class="css-15651n7" v-if="typeVal == 0">
                  <div class="css-xjlny9">
                    {{ $t("message.login.zhanghao") }}
                  </div>
                  <div class="css-hiy16i">
                    <div class="css-13xytqh">
                      <input
                        data-bn-type="input"
                        autocomplete="off"
                        type="email"
                        :placeholder="$t('message.login.qsr_zhanghao')"
                        name="email"
                        class="css-16fg16t"
                        value=""
                        v-model="restObj.username"
                      />
                      <div class="bn-input-suffix css-vurnku">
                        <div class="css-1gkkq18"></div>
                      </div>
                    </div>
                  </div>
                  <div class="css-xjlny9" style="margin-top: 10px">
                    {{ $t("message.login.yanzhengma") }}
                  </div>
                  <div class="css-hiy16i">
                    <div class="css-13xytqh">
                      <el-input
                        :placeholder="$t('message.login.qsr_yanzhengma')"
                        clearable
                        class="rest3"
                        value=""
                        v-model.trim.number="restObj.verifcode"
                      >
                        <el-button
                          slot="append"
                          @click="getVerifcode"
                          :disabled="isDisabaled"
                          >{{ VeriCode }}</el-button
                        >
                      </el-input>
                    </div>
                  </div>
                  <div class="css-xjlny9" style="margin-top: 10px">
                    {{ $t("message.login.xinmima") }}
                  </div>
                  <div class="css-hiy16i">
                    <div class="css-13xytqh">
                      <el-input
                        :placeholder="$t('message.user.qsr_xinmima')"
                        clearable
                        type="email"
                        class="rest3"
                        show-password
                        value=""
                        v-model.trim="restObj.password"
                      />
                    </div>
                  </div>
                  <div class="help_default css-1acqidq"></div>
                </div>
                <div class="css-15651n7" v-else-if="typeVal == 1">
                  <div class="css-xjlny9">
                    {{ $t("message.login.zhanghao") }}
                  </div>
                  <div class="css-hiy16i">
                    <div class="css-4cffwv">
                      <div class="css-1xcr715">
                        <el-input
                          data-bn-type="input"
                          autocomplete="off"
                          class="css-uesmnb"
                          :placeholder="$t('message.login.qsr_zhanghao')"
                          v-model.number="restObj.username"
                          clearable
                        />
                        <div class="bn-input-suffix css-vurnku">
                          <div class="css-10nf7hq"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="css-xjlny9" style="margin-top: 10px">
                    {{ $t("message.login.yanzhengma") }}
                  </div>
                  <div class="css-hiy16i">
                    <div class="css-13xytqh">
                      <el-input
                        :placeholder="$t('message.login.qsr_yanzhengma')"
                        clearable
                        class="rest3"
                        value=""
                        v-model.trim.number="restObj.verifcode"
                      >
                        <el-button
                          slot="append"
                          @click="getVerifcode"
                          :disabled="isDisabaled"
                          >{{ VeriCode }}</el-button
                        >
                      </el-input>
                    </div>
                  </div>
                  <div class="css-xjlny9" style="margin-top: 10px">
                    {{ $t("message.login.xinmima") }}
                  </div>
                  <div class="css-hiy16i">
                    <div class="css-13xytqh">
                      <el-input
                        :placeholder="$t('message.user.qsr_xinmima')"
                        clearable
                        type="email"
                        class="rest3"
                        show-password
                        value=""
                        v-model.trim="restObj.password"
                      />
                    </div>
                  </div>
                  <div class="help_default css-1acqidq"></div>
                </div>
                <div class="css-15651n7" v-else-if="typeVal == 2">
                  <div class="css-xjlny9">
                    {{ $t("message.login.zhanghao") }}
                  </div>
                  <div class="css-hiy16i">
                    <div class="css-13xytqh">
                      <input
                        data-bn-type="input"
                        autocomplete="off"
                        type="email"
                        :placeholder="$t('message.login.qsr_zhanghao')"
                        name="email"
                        class="css-16fg16t"
                        value=""
                        v-model="restObj.username"
                      />
                      <div class="bn-input-suffix css-vurnku">
                        <div class="css-1gkkq18"></div>
                      </div>
                    </div>
                  </div>
                  <div class="css-xjlny9" style="margin-top: 10px">
                    {{ $t("message.login.6weigugeyanzhnegma") }}
                  </div>
                  <div class="css-hiy16i">
                    <div class="css-13xytqh">
                      <el-input
                        :placeholder="$t('message.login.qsr_yanzhengma')"
                        clearable
                        class="rest3"
                        value=""
                        v-model.trim.number="restObj.verifcode"
                      >
                      </el-input>
                    </div>
                  </div>
                  <div class="css-xjlny9" style="margin-top: 10px">
                    {{ $t("message.login.xinmima") }}
                  </div>
                  <div class="css-hiy16i">
                    <div class="css-13xytqh">
                      <el-input
                        :placeholder="$t('message.user.qsr_xinmima')"
                        clearable
                        type="email"
                        class="rest3"
                        show-password
                        value=""
                        v-model.trim="restObj.password"
                      />
                    </div>
                  </div>
                  <div class="help_default css-1acqidq"></div>
                </div>
                <button
                  data-bn-type="button"
                  class="css-1bsmpdm"
                  @click="nextStep"
                >
                  {{ $t("message.login.chongzhimima") }}
                </button>
              </div>
            </div>
          </div>
        </div>
        <div class="css-vurnku"></div>
      </main>
    </div>
    <!-- <footer-view></footer-view> -->
  </div>
</template>
<script>
import Axios from "@/api/login/login";
export default {
  name: "restPwd",
  data() {
    return {
      isDisabaled: false,
      VeriCode: this.$t("message.user.huoquyanzhengma"),
      tabArr: [
        this.$t("message.login.youxiang"),
        this.$t("message.login.shoujihao"),
        this.$t("message.login.zhanghao"),
      ],
      typeVal: 0,
      restObj: {
        username: "",
        password: "",
        verifcode: "",
        verifcode_type: "1",
      },
      currentType: 2,
      target: "",
      timer: null,
    };
  },
  methods: {
    tansferSelecCoun() {
      this.$refs.selecCoun.isShow();
    },
    nextStep() {
      ///验证账号
      if (!this.restObj.username) {
        this.$message.error(this.$t("message.login.qsr_zhanghao"));
        return;
      }

      ///验证码判断
      if (!this.restObj.verifcode) {
        this.$message.error(this.$t("message.login.qsr_yanzhengma"));
        return;
      }
      Axios.fixResgister({
        username: this.restObj.username,
        password: this.restObj.password,
        verifcode: this.restObj.verifcode,
        verifcode_type: this.currentType,
      }).then((res) => {
        if (res.code == 0) {
          this.$message.success(this.$t("message.login.mimachongzhichenggong"));
          this.$router.push("/login");
        }
      });
    },
    getVerifcode() {
      if (this.restObj.username != "") {
        Axios.forgotVericode({
          verifcode_type: this.currentType,
          username: this.restObj.username,
        }).then((res) => {
          if (this.currentType == 2 && !res.data.email_authority) {
            this.$message.warning(this.$t("message.login.nobindemail"));
            return;
          }

          if (this.currentType == 1 && !res.data.phone_authority) {
            this.$message.warning(this.$t("message.login.nobindphone"));
            return;
          }

          if (this.currentType == 3 && !res.data.google_auth_bind) {
            this.$message.warning(this.$t("message.login.nobindgoogle"));
            return;
          }

          this.target =
            res.data.email || res.data.phone || res.data.google_auth_secret;
          this.$message.success(
            this.$t("message.login.alreadysend") + this.target
          );
          this.sendCode();
          this.isDisabaled = true;
          this.VeriCode = 60;
          clearInterval(this.timer);
          this.timer = setInterval(() => {
            this.VeriCode--;
            if (this.VeriCode == 0) {
              this.isDisabaled = false;
              clearInterval(this.timer);
              this.VeriCode = this.$t("message.login.fasongyanzhengma");
            }
          }, 1000);
        });
      } else {
        this.$message.error(this.$t("message.login.youxiangbunengweikong"));
      }
    },
    sendCode() {
      setTimeout(() => {
        if (this.target) {
          Axios.getVeriCode({
            target: this.target,
          }).then((res) => {
            if (res.code == "0") {
              this.$message.success(
                this.$t("message.login.yanzhengmafasongchenggong")
              );
            }
          });
        }
      }, 2000);
    },
    changeTypeEmaPwd(val) {
      this.typeVal = val;
      if (val == 0) {
        this.currentType = 2;
      } else if (val == 1) {
        this.currentType = 1;
      } else {
        this.currentType = 3;
      }
      this.restObj = {
        username: "",
        password: "",
        verifcode: "",
        verifcode_type: val == 0 ? 2 : val == 1 ? 1 : val == 2 ? 3 : "",
      };
    },
  },
};
</script>
<style lang="css" scoped>
@import url("../../assets/login/restpwd.css");
@import url("../../assets/golab.css");
.el-input--suffix >>> .el-input__inner {
  padding-right: 30px;
  outline: none;
  border: none;
}
</style>
