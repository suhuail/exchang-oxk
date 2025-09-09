<template>
  <div class="right-view">
    <div class="right-header">
      <div class="account-view">
        <div class="account-left-header light-background-color">
          <div class="font-size28 font-bold">
            {{ $t("message.user.zhanghuanquan") }}
          </div>
          <div class="account-icon-view">
            <div class="flex-row-center">
              <img
                v-if="googleverif"
                src="../../assets/newImages/icon-image/account-security/success-green.png"
                alt=""
              />
              <img
                v-else
                src="../../assets/newImages/icon-image/account-security/error.png"
                alt=""
              />
              <div>{{ $t("message.user.gugeyanzhengqi") }}</div>
            </div>
            <div class="flex-row-center">
              <img
                v-if="phoneverif"
                src="../../assets/newImages/icon-image/account-security/success-green.png"
                alt=""
              />
              <img
                v-else
                src="../../assets/newImages/icon-image/account-security/error.png"
                alt=""
              />
              <div>{{ $t("message.user.shoujirenzheng") }}</div>
            </div>
            <div class="flex-row-center">
              <img
                v-if="emailverif"
                src="../../assets/newImages/icon-image/account-security/success-green.png"
                alt=""
              />
              <img
                v-else
                src="../../assets/newImages/icon-image/account-security/error.png"
                alt=""
              />
              <div>{{ $t("message.user.youxiangrenzheng") }}</div>
            </div>
            <div class="flex-row-center">
              <img
                v-if="identityverif"
                src="../../assets/newImages/icon-image/account-security/success-green.png"
                alt=""
              />
              <img
                v-else
                src="../../assets/newImages/icon-image/account-security/error.png"
                alt=""
              />
              <div>{{ $t("message.user.shenfenrenzheng") }}</div>
            </div>
            <div class="flex-row-center">
              <img
                v-if="advancedverif"
                src="../../assets/newImages/icon-image/account-security/success-green.png"
                alt=""
              />
              <img
                v-else
                src="../../assets/newImages/icon-image/account-security/error.png"
                alt=""
              />
              <div>{{ $t("message.user.gaojirenzheng") }}</div>
            </div>
          </div>
        </div>
        <div class="header-icon-view">
          <img
            src="../../assets/newImages/icon-image/account-security/security-icon.png"
            width="100px"
            height="100px"
          />
        </div>
      </div>
    </div>
    <!-- 多重验证-->
    <div class="account-content-box">
      <div class="margin-left10 font-size20 margin-top-bottom10">
        {{ $t("message.user.duochongrenzheng") }}
      </div>
      <div class="account-list">
        <div class="flex-row-center">
          <img
            class="list-left-img"
            src="../../assets/newImages/icon-image/account-security/1.png"
            alt=""
          />
          <div class="margin-left10">
            <div>
              {{ $t("message.user.gugeyanzhengqi") }}（{{
                $t("message.user.tuijian")
              }}）
            </div>
            <div class="linght-grey-color margin-top5">
              {{ $t("message.user.baohunindejiaoyihezhanghuanquan") }}
            </div>
          </div>
        </div>
        <div class="flex-row-center list-icon justify-flex-end">
          <img
            class="list-img"
            v-if="googleverif"
            src="../../assets/newImages/icon-image/account-security/success-green.png"
            alt=""
          />
          <img
            class="list-img"
            v-else
            src="../../assets/newImages/icon-image/account-security/error.png"
            alt=""
          />
          <div>
            {{
              googleverif
                ? $t("message.user.qiyong")
                : $t("message.user.weibangding")
            }}
          </div>
        </div>
        <div class="justify-flex-end">
          <button
            v-if="!googleverif"
            class="light-grey-button"
            @click="googleBtn"
          >
            {{ $t("message.user.bangding") }}
          </button>
          <button v-else class="light-grey-button" @click="unbind(1)">
            {{ $t("message.user.chongzhi2") }}
          </button>
        </div>
      </div>
      <div class="account-list">
        <div class="flex-row-center">
          <img
            class="list-left-img"
            src="../../assets/newImages/icon-image/account-security/2.png"
            alt=""
          />
          <div class="margin-left10">
            <div>{{ $t("message.user.shoujirenzheng") }}</div>
            <div class="linght-grey-color margin-top5">
              {{ $t("message.user.baohunindejiaoyihezhanghuanquan") }}
            </div>
          </div>
        </div>
        <div class="flex-row-center list-icon justify-flex-end">
          <img
            class="list-img"
            v-if="phoneverif"
            src="../../assets/newImages/icon-image/account-security/success-green.png"
            alt=""
          />
          <img
            class="list-img"
            v-else
            src="../../assets/newImages/icon-image/account-security/error.png"
            alt=""
          />
          <div v-if="phoneverif">{{ phone }}</div>
          <div v-else>{{ $t("message.user.weibangding") }}</div>
        </div>
        <div class="justify-flex-end">
          <button
            v-if="!phoneverif"
            class="light-grey-button"
            @click="openPhone"
          >
            {{ $t("message.user.bangding") }}
          </button>
          <button v-else class="light-grey-button" @click="unbind(2)">
            {{ $t("message.user.chongzhi2") }}
          </button>
        </div>
      </div>
      <div class="account-list">
        <div class="flex-row-center">
          <img
            class="list-left-img"
            src="../../assets/newImages/icon-image/account-security/3.png"
            alt=""
          />
          <div class="margin-left10">
            <div>{{ $t("message.user.youxiangrenzheng") }}</div>
            <div class="linght-grey-color margin-top5">
              {{ $t("message.user.baohunindejiaoyihezhanghuanquan") }}
            </div>
          </div>
        </div>
        <div class="flex-row-center list-icon justify-flex-end">
          <img
            class="list-img"
            v-if="emailverif"
            src="../../assets/newImages/icon-image/account-security/success-green.png"
            alt=""
          />
          <img
            class="list-img"
            v-else
            src="../../assets/newImages/icon-image/account-security/error.png"
            alt=""
          />
          <div v-if="emailverif">{{ email }}</div>
          <div v-else>{{ $t("message.user.weibangding") }}</div>
        </div>
        <div class="justify-flex-end">
          <button
            v-if="!emailverif"
            class="light-grey-button"
            @click="openEmail"
          >
            {{ $t("message.user.bangding") }}
          </button>
          <button v-else class="light-grey-button" @click="unbind(3)">
            {{ $t("message.user.chongzhi2") }}
          </button>
        </div>
      </div>
      <div class="account-list">
        <div class="flex-row-center">
          <img
            class="list-left-img"
            src="../../assets/newImages/icon-image/account-security/4.png"
            alt=""
          />
          <div class="margin-left10">
            <div>{{ $t("message.user.shenfenrenzheng") }}</div>
            <div class="linght-grey-color margin-top5">
              {{ $t("message.user.baohunindejiaoyihezhanghuanquan") }}
            </div>
          </div>
        </div>
        <div class="flex-row-center list-icon justify-flex-end">
          <img
            class="list-img"
            v-if="identityverif"
            src="../../assets/newImages/icon-image/account-security/success-green.png"
            alt=""
          />
          <img
            class="list-img"
            v-else
            src="../../assets/newImages/icon-image/account-security/error.png"
            alt=""
          />
          <div>
            {{
              identityverif
                ? $t("message.user.yirenzheng")
                : $t("message.user.weirenzheng")
            }}
          </div>
        </div>
        <div class="justify-flex-end">
          <button class="light-grey-button" @click="openIdentity">
            {{
              !identityverif
                ? $t("message.user.bangding")
                : $t("message.user.chakan")
            }}
          </button>
        </div>
      </div>
      <div class="account-list margin-bottom30">
        <div class="flex-row-center">
          <img
            class="list-left-img"
            src="../../assets/newImages/icon-image/account-security/5.png"
            alt=""
          />
          <div class="margin-left10">
            <div>{{ $t("message.user.gaojirenzheng") }}</div>
            <div class="linght-grey-color margin-top5">
              {{ $t("message.user.baohunindejiaoyihezhanghuanquan") }}
            </div>
          </div>
        </div>
        <div class="flex-row-center list-icon justify-flex-end">
          <img
            class="list-img"
            v-if="advancedverif"
            src="../../assets/newImages/icon-image/account-security/success-green.png"
            alt=""
          />
          <img
            class="list-img"
            v-else
            src="../../assets/newImages/icon-image/account-security/error.png"
            alt=""
          />
          <div>
            {{
              advancedverif
                ? $t("message.user.yirenzheng")
                : $t("message.user.weirenzheng")
            }}
          </div>
        </div>
        <div class="justify-flex-end">
          <button class="light-grey-button" @click="openAdvance">
            {{
              !advancedverif
                ? $t("message.user.bangding")
                : $t("message.user.chakan")
            }}
          </button>
        </div>
      </div>
    </div>
    <!-- 账号设置-->
    <div class="account-content-box">
      <div class="margin-left10 font-size20 margin-top-bottom10">
        {{ $t("message.user.zhanghaoshezhi") }}
      </div>
      <div class="account-list">
        <div class="flex-row-center">
          <img
            class="list-left-img"
            src="../../assets/newImages/icon-image/account-security/6.png"
            alt=""
          />
          <div class="margin-left10">
            <div>{{ $t("message.user.denglumima") }}</div>
            <div class="linght-grey-color margin-top5">
              {{ $t("message.user.yongyuguanlininzhanghudedenglumima") }}
            </div>
          </div>
        </div>
        <div class="justify-flex-end">
          <button class="light-grey-button" @click="openLoginPassword">
            {{ $t("message.user.xiugai") }}
          </button>
        </div>
      </div>
      <div class="account-list">
        <div class="flex-row-center">
          <img
            class="list-left-img"
            src="../../assets/newImages/icon-image/account-security/7.png"
            alt=""
          />
          <div class="margin-left10">
            <div>{{ $t("message.user.zijinmima") }}</div>
            <div class="linght-grey-color margin-top5">
              {{ $t("message.user.yongyuguanlininzhanghudezijinmima") }}
            </div>
          </div>
        </div>
        <div class="justify-flex-end">
          <button class="light-grey-button" @click="openFundsPassword">
            {{ $t("message.user.xiugai") }}
          </button>
        </div>
      </div>
      <div class="account-list">
        <div class="flex-row-center">
          <img
            class="list-left-img"
            src="../../assets/newImages/icon-image/account-security/8.png"
            alt=""
          />
          <div class="margin-left10">
            <div>{{ $t("message.user.rengongchongzhi") }}</div>
            <div class="linght-grey-color margin-top5">
              {{ $t("message.user.lianxirengongkefuchongzhi") }}
            </div>
          </div>
        </div>
        <div class="flex-row-center list-icon justify-flex-end">
          <div class="red" v-if="manualStatus == 1">
            {{ $t("message.user.shenhezhong") }}
          </div>
          <div class="green" v-if="manualStatus == 2">
            {{ $t("message.user.shenhetongguo") }}
          </div>
          <div class="red" v-if="manualStatus == 3">
            {{ $t("message.user.shenheweitongguo") }}
          </div>
        </div>
        <div class="justify-flex-end">
          <button class="light-grey-button" @click="unbind(0)">
            {{ $t("message.user.chongzhi2") }}
          </button>
        </div>
      </div>
    </div>
    <!-- 弹窗 -->
    <email-bind :isShow.sync="isShow"></email-bind>
    <phone-bind :isShowPhone.sync="isShowPhone"></phone-bind>
    <google-bind :isShowGoogle.sync="isShowGoogle"></google-bind>
    <login-password
      :isShowLoginPassword.sync="isShowLoginPassword"
    ></login-password>
    <funds-password :isShowFund.sync="isShowFund"></funds-password>
    <identity-authenty
      :isShowIdentity.sync="isShowIdentity"
    ></identity-authenty>
    <advance-certify :isShowAdvance.sync="isShowAdvance"></advance-certify>
    <manual-reset
      :isShowManual.sync="isShowManual"
      :status="manualStatus"
      :selectType="radioType"
    ></manual-reset>
  </div>
</template>
<script>
import AdvanceCertify from "./components/advanceCertify.vue";

import emailBind from "./components/emailBind.vue";
import FundsPassword from "./components/fundsPassword.vue";
import GoogleBind from "./components/googleBind.vue";
import IdentityAuthenty from "./components/identityAuthenty.vue";
import LoginPassword from "./components/loginPassword.vue";
import ManualReset from "./components/manualReset.vue";
import PhoneBind from "./components/phoneBind.vue";
export default {
  components: {
    emailBind,
    PhoneBind,
    GoogleBind,
    LoginPassword,
    FundsPassword,
    IdentityAuthenty,
    AdvanceCertify,
    ManualReset,
  },
  data() {
    return {
      //认证状态，false为未绑定，true为绑定
      googleverif: false,
      emailverif: false,
      phoneverif: false,
      identityverif: false,
      advancedverif: false,
      //弹窗
      isShowPhone: false,
      isShow: false,
      isShowGoogle: false,
      isShowLoginPassword: false,
      isShowFund: false,
      isShowIdentity: false,
      isShowAudit: false,
      isShowAdvance: false,
      isShowManual: false,
      email: "",
      phone: "",
      showEmail: "",
      showPhone: "",
      idetifyStatus: "", //身份认证状态
      manualStatus: null, //人工重置的审核状态
      radioType: 0, //人工重置单选框选中的值
    };
  },
  mounted() {
    if (this.$store.state.token) {
      this.getUserInfo();
      this.getManualInfo();
    }
  },
  methods: {
    //获取用户信息
    getUserInfo() {
      this.$fetch("api/localuser!get.action").then((res) => {
        this.googleverif = res.data.googleverif;
        this.emailverif = res.data.emailverif;
        this.phoneverif = res.data.phoneverif;
        this.identityverif = res.data.identityverif;
        this.advancedverif = res.data.advancedverif;
        this.isShow = false;
        this.isShowPhone = false;
        this.isShowGoogle = false;
        this.isShowLoginPassword = false;
        this.isShowFund = false;

        //邮箱和手机事情打*显示的
        if (res.data.email) {
          let arremail = res.data.email.split("@");
          this.email =
            res.data.email.substring(0, 3) + "*****" + "@" + arremail[1];
        }

        if (res.data.phone) {
          this.phone = res.data.phone.replace(
            res.data.phone.substr(3, 4),
            "****"
          );
        }
      });
    },
    //打开绑定邮箱弹窗
    openEmail() {
      this.isShow = true;
    },
    //打开绑定手机弹窗
    openPhone() {
      this.isShowPhone = true;
    },
    //打开绑定谷歌验证器弹窗
    googleBtn() {
      this.isShowGoogle = true;
    },
    //修改登录密码弹窗
    openLoginPassword() {
      this.isShowLoginPassword = true;
    },
    //修改资金验证码
    openFundsPassword() {
      this.isShowFund = true;
    },
    //身份认证绑定
    openIdentity() {
      this.isShowIdentity = true;
    },
    //高级认证
    openAdvance() {
      if (!this.identityverif) {
        this.$message.warning(
          this.$t("message.home.shenfenrenzhenghoujinxinggaojirenzheng")
        );
        return;
      }
      this.isShowAdvance = true;
    },
    getManualInfo() {
      this.$fetch("api/user!get_safeword_apply.action").then((res) => {
        if (res.data.length > 0) {
          this.manualStatus = res.data[0].status;
        }
      });
    },
    //重置谷歌，手机，邮箱和人工重置功能
    unbind(type) {
      if (!this.identityverif) {
        this.$message.warning(
          this.$t("message.home.weishimingrenzhnegqingxainshimingrenzheng")
        );
        return;
      }
      this.getManualInfo();

      this.radioType = type;
      this.isShowManual = true;
    },
    //关掉人工重置弹窗
    closeManual() {
      this.isShowManual = false;
    },
  },
};
</script>
<style scoped>
/* 头部样式 */
.account-view {
  display: flex;
}

.account-view > div {
  flex: 1;
}

.account-left-header {
  display: flex;
  flex-direction: column;
  padding: 25px 50px;
  min-width: 1000px;
}

.account-left-header > div {
  flex: 1;
}

.account-icon-view {
  display: flex;
  margin-top: 15px;
}

.account-icon-view > div {
  flex-direction: row;
  flex: 1;
}

.account-icon-view > div > img,
.list-icon > img {
  width: 25px;
  height: 25px;
  display: inline-block;
  margin-right: 10px;
}

.header-icon-view {
  display: flex;
  justify-content: flex-end;
  padding-right: 50px;
  padding-top: 10px;
}

/* 内容块 */
.account-list {
  display: flex;
  align-items: center;
  padding: 24px 0;
  border-bottom: 1px solid #e5e5e5;
}
.account-list > div {
  flex: 1;
  display: flex;
}
.list-img {
  display: inline-block;
  width: 25px;
  height: 25px;
}
.list-left-img {
  display: inline-block;
  width: 24px;
  height: 24px;
}
.account-content-box {
  margin: 20px 50px;
}

.margin-top5 {
  margin-top: 5px;
}
</style>
