<template>
  <main class="security-center-page w-[1531px] m-auto mt-[59px] flex flex-col">
    <span class="text-[32px] font-semibold">{{$t('message.account.securityCenter.title')}} </span>
    <div
      class="gap-[17px] mt-[50px] px-[30px] py-[28px] bg-[#FFFAF7] flex items-center"
    >
      <img class="w-[52px] h-[52px]" src="~@/assets/images/account/icon3.png" />
      <div class="flex flex-col ">
        <span class="text-[28px] font-semibold">{{$t('message.account.securityCenter.pendingSecurityCenter')}}</span>
        <span class="text-[15px] text-[#929292]"
          >{{$t('message.account.securityCenter.protectFund')}}</span
        >
      </div>
    </div>
    <div class=" border border-[#D9D9D9] flex flex-col">
      <div
        class="py-[19.5px] px-[17px] flex border-b border-[#D9D9D9] gap-[13px] py-[19.5px]"
      >
        <img
          class="w-[34px] h-[34px]"
          src="~@/assets/images/account/icon4.png"
        />
        <div class="flex flex-col flex-1">
          <span class="text-[20px] flex gap-[5px] items-center"
            >{{$t('message.account.securityCenter.passKey')}}
            <span
              class=" rounded-[5px] text-[16px] font-semibold py-[2px] px-[5px] bg-[#B9F547]"
              >{{$t('message.account.securityCenter.recommended')}}</span
            ></span
          >
          <span class="text-[15px] text-[#929292]"
            >{{$t('message.account.securityCenter.passKeyDescription')}}</span
          >
        </div>
        <div class="flex items-center">
          <span class=" cursor-pointer text-[#4285F4] text-[15px]">{{$t('message.account.setup')}}</span>
        </div>
      </div>

      <div class="py-[19.5px] px-[17px] flex gap-[13px] py-[19.5px]">
        <img
          class="w-[34px] h-[34px]"
          src="~@/assets/images/account/icon5.png"
        />
        <div class="flex flex-col flex-1">
          <span class="text-[20px]">{{$t('message.account.securityCenter.authenticationApp')}}</span>
          <span class="text-[15px] text-[#929292]"
            >{{$t('message.account.securityCenter.authenticationAppDescription')}}</span
          >
        </div>
        <div 
          class="flex items-center"
          @click="goToAuthApp"
        >
          <span class=" cursor-pointer text-[#4285F4] text-[15px]">{{$t('message.account.setup')}}</span>
        </div>
      </div>
    </div>

    <div class="mt-[50px] flex flex-col">
      <span class="text-[24px] font-semibold">{{$t('message.account.securityCenter.authenticationMethod')}}</span>
      <div class="mt-[24px] flex flex-col">
        <div
          class="flex items-center gap-[13px] border-b border-[#D9D9D9] py-[19.5px]"
        >
          <img
            class="w-[34px] h-[34px]"
            src="~@/assets/images/account/icon6.png"
          />
          <div class="flex-1 flex flex-col gap-[3px]">
            <span class=" text-[20px] ">{{$t('message.account.securityCenter.phoneAuth')}}</span>
            <span class="text-[15px] text-[#929292]">
              {{$t('message.account.securityCenter.phoneAuthDescription')}}
            </span>
          </div>
          <span class="text-[15px] text-[#929292]">***609</span>

          <span class=" cursor-pointer text-[#4285F4] text-[15px]">
            {{$t('message.account.securityCenter.changePhone')}}
          </span>
        </div>

        <div
          class="flex items-center gap-[13px] border-b border-[#D9D9D9] py-[19.5px]"
        >
          <img
            class="w-[34px] h-[34px]"
            src="~@/assets/images/account/icon7.png"
          />
          <div class="flex-1 flex flex-col gap-[3px]">
            <span class=" text-[20px] ">{{$t('message.account.securityCenter.emailAuth')}}</span>
            <span class="text-[15px] text-[#929292]">
              {{$t('message.account.securityCenter.emailAuthDescription')}}
            </span>
          </div>
          <span class="text-[15px] text-[#929292]">198***@qq.com</span>

          <span 
            class=" cursor-pointer text-[#4285F4] text-[15px]"
            @click="goToEditEmail"
          >
            {{$t('message.account.securityCenter.changeEmail')}}
          </span>
        </div>

        <div class="flex items-center gap-[13px] py-[19.5px]">
          <img
            class="w-[34px] h-[34px]"
            src="~@/assets/images/account/icon8.png"
          />
          <div class="flex-1 flex flex-col gap-[3px]">
            <span class=" text-[20px] ">{{$t('message.account.securityCenter.loginPassword')}}</span>
            <span class="text-[15px] text-[#929292]">
              {{$t('message.account.securityCenter.loginPasswordDescription')}}
            </span>
          </div>
          <span class="text-[15px] text-[#929292]">******</span>

          <span 
            class=" cursor-pointer text-[#4285F4] text-[15px]"
            @click="passwordVerifyDialogVisible = true"
          >
            {{$t('message.account.securityCenter.changePassword.title')}}
          </span>
        </div>
      </div>
    </div>

    <div class="mt-[50px] flex flex-col">
      <span class="text-[24px] font-semibold">{{$t('message.account.securityCenter.advancedSecurity')}}</span>
      <div class="mt-[24px] flex flex-col">
        <div
          class="flex items-center gap-[13px] border-b border-[#D9D9D9] py-[19.5px]"
        >
          <img
            class="w-[34px] h-[34px]"
            src="~@/assets/images/account/icon9.png"
          />
          <div class="flex-1 flex flex-col gap-[3px]">
            <span class=" text-[20px] ">{{$t('message.account.securityCenter.deviceManagement')}}</span>
            <span class="text-[15px] text-[#929292]">
              {{$t('message.account.securityCenter.deviceManagementDescription')}}
            </span>
          </div>

          <span class=" cursor-pointer text-[#4285F4] text-[15px]"> {{$t('message.account.securityCenter.manage')}} </span>
        </div>

        <div
          class="flex items-center gap-[13px] border-b border-[#D9D9D9] py-[19.5px]"
        >
          <img
            class="w-[34px] h-[34px]"
            src="~@/assets/images/account/icon10.png"
          />
          <div class="flex-1 flex flex-col gap-[3px]">
            <span class=" text-[20px] ">{{$t('message.account.securityCenter.antiPhising.title')}}</span>
            <span class="text-[15px] text-[#929292]">
              {{$t('message.account.securityCenter.antiPhising.description')}}
            </span>
          </div>
          <span class="text-[15px] text-[#929292]">g****</span>

          <span 
            class=" cursor-pointer text-[#4285F4] text-[15px]"
            @click="goToAntiPhishingManage"
          > 
            {{$t('message.account.securityCenter.manage')}} 
          </span>
        </div>

        <div class="flex items-center gap-[13px] py-[19.5px]">
          <img
            class="w-[34px] h-[34px]"
            src="~@/assets/images/account/icon11.png"
          />
          <div class="flex-1 flex flex-col gap-[3px]">
            <span class=" text-[20px] ">{{$t('message.account.securityCenter.tradingPermission')}}</span>
            <span class="text-[15px] text-[#929292]">
              {{$t('message.account.securityCenter.tradingPermissionDescription')}}
            </span>
          </div>
          <span class="text-[15px] text-[#929292]">{{$t('message.account.securityCenter.turnedOff')}}</span>

          <span
            @click="transactionAuthorityDialogVisible=true"
            class=" cursor-pointer text-[#4285F4] text-[15px]"
          >
          {{$t('message.account.setup')}}
          </span>
          <span class=" cursor-pointer text-[#4285F4] text-[15px]"> {{$t('message.account.securityCenter.turnOn')}} </span>
        </div>
      </div>
    </div>

    <div class="mt-[50px] flex flex-col">
      <span class="text-[24px] font-semibold">{{$t('message.account.securityCenter.accountManagement')}}</span>
      <div class="mt-[24px] flex flex-col">
        <div class="flex items-center gap-[13px] py-[19.5px]" @click="goToFreezeAccount">
          <img
            class="w-[34px] h-[34px]"
            src="~@/assets/images/account/icon12.png"
          />
          <div class="flex-1 flex flex-col gap-[3px]">
            <span class=" text-[20px]">{{$t('message.account.securityCenter.freezeAccount.title')}}</span>
            <span class="text-[15px] text-[#929292]">
              {{$t('message.account.securityCenter.freezeAccount.description')}}
            </span>
          </div>

          <i
            class="el-icon-arrow-right text-[#000000] text-[18px] cursor-pointer"
          ></i>
        </div>
      </div>
    </div>
    <el-dialog
      :visible="transactionAuthorityDialogVisible"
      width="749px"
      @close="transactionAuthorityDialogVisible = false"
      class="transaction-authority-dialog"
      custom-class="!rounded-[10px]"
    >
      <div class=" w-full flex flex-col rounded-[10px]">
        <div class="px-[33px] py-[13.5px] flex border-b border-[#929292]">
          <div class="flex flex-col w-full">
            <span class="text-[20px] font-semibold">{{$t('message.account.securityCenter.tradingPermission')}}{{$t('message.account.setup')}}</span>
            <span class="text-[18px] text-[#929292]"
              >{{$t('message.account.securityCenter.tradingPermissionSetupDescription')}}</span
            >
          </div>
          <i
            @click="transactionAuthorityDialogVisible = false"
            class=" cursor-pointer el-icon-close text-[20px] text-[#929292] hover:text-black"
          ></i>
        </div>
        <div class="">
          <el-tabs :tab-position="'left'" class="h-[657px]">
            <el-tab-pane :label="$t('message.account.securityCenter.tradingMarket')">
              <div class="flex flex-col gap-[23px]">
                <div class="flex items-center">
                  <span class="flex-1">{{$t('message.account.securityCenter.spotTrading')}}</span>
                  <el-switch> </el-switch>
                </div>

                <div class="flex items-center">
                  <span class="flex-1">{{$t('message.account.securityCenter.futureTrading')}}</span>
                  <el-switch> </el-switch>
                </div>
                <div class="flex items-center">
                  <span class="flex-1">{{$t('message.account.securityCenter.settlementTrading')}}</span>
                  <el-switch> </el-switch>
                </div>
                <div class="flex items-center">
                  <span class="flex-1">{{$t('message.account.securityCenter.marginTrading')}}</span>
                  <el-switch> </el-switch>
                </div>
                <div class="flex items-center">
                  <span class="flex-1">{{$t('message.account.securityCenter.optionsTrading')}}</span>
                  <el-switch> </el-switch>
                </div>
              </div>
            </el-tab-pane>
            <el-tab-pane :label="$t('message.account.securityCenter.tradingPair')">
              <div class="flex flex-col ">
                <el-input
                  prefix-icon="el-icon-search"
                  :placeholder="$t('message.account.search')"
                ></el-input>
                <div
                  class="text-[18px] text-[#929292] font-medium mt-[40px] flex items-center pb-[14px] border-b border-[#929292]"
                >
                  <span class="w-[166px]">{{$t('message.account.securityCenter.pair')}}</span>
                  <span class="w-[170px]">{{$t('message.account.securityCenter.possibleTrading')}}(669)</span>
                  <span>{{$t('message.account.securityCenter.disabledTrading')}}(0)</span>
                </div>
                <div
                  class="mt-[14px] pb-[14px] flex flex-col gap-[25px] text-[18px] text-[#000000] font-medium"
                >
                  <div
                    v-for="item of [$t('message.account.all'), 'USDT', 'USDC', 'BTC', 'ETH', 'DAI', 'SOL', 'OKB', 'TON', 'DOGE']"
                    :key="item"
                    class="flex items-center"
                  >
                    <span class="w-[166px]">{{item}}</span>
                    <span class="w-[170px]"> <el-switch> </el-switch></span>
                    <span> <el-switch> </el-switch></span>
                  </div>
                </div>
              </div>
            </el-tab-pane>
            <el-tab-pane :label="$t('message.account.securityCenter.maximumLeverage')">
              <span slot="label" class="">
                {{$t('message.account.securityCenter.maximumLeverage')}}
                <i class="el-icon-warning-outline"></i>
              </span>
              <el-form label-position="top">
                <div class="flex gap-[49px]">
                  <el-form-item :label="$t('message.account.securityCenter.perpetualLeverage')" class="flex-1">
                    <el-input value="100x"></el-input>
                  </el-form-item>
                  <el-form-item :label="$t('message.account.securityCenter.futureLeverage')" class="flex-1">
                    <el-input value="20x"></el-input>
                  </el-form-item>
                </div>
                <div class="flex gap-[49px]">
                  <el-form-item :label="$t('message.account.securityCenter.marginTrading')" class="flex-1">
                    <el-input value="10X"></el-input>
                  </el-form-item>

                  <el-form-item :label="$t('message.account.securityCenter.autoBorrow')" class="flex-1">
                    <el-input value="10X"></el-input>
                  </el-form-item>
                </div>
              </el-form>
              <span class="mt-[40px] text-[15px] text-[#929292]">{{ $t('message.account.securityCenter.leverageDescription') }}</span>
            </el-tab-pane>
          </el-tabs>
        </div>
        <div
          class="flex justify-end gap-[15px] py-[15px] px-[21px] border-t border-[#929292]"
        >
          <el-button
            @click="transactionAuthorityDialogVisible = false"
            type="default"
            round
            >{{ $t('message.account.cancel') }}</el-button
          >
          <el-button
            @click="transactionAuthorityDialogVisible = false"
            type="primary"
            round
            >{{ $t('message.account.save') }}</el-button
          >
        </div>
      </div>
    </el-dialog>
    <el-dialog
      :visible.sync="passwordVerifyDialogVisible"
      width="400px"
      @close="passwordVerifyDialogVisible = false"
      class="password-verify-dialog"
      custom-class="!rounded-[10px]"
    >
      <div class="flex flex-col items-start py-8">
        <span class="text-[20px] font-semibold text-gray-500 mb-2">1/2</span>
        <span class="text-[20px] font-semibold mb-2">{{ $t('message.account.securityCenter.passwordVerifyDialog.title') }}</span>
        <span class="text-[#929292] text-[15px] mb-6">{{ $t('message.account.securityCenter.passwordVerifyDialog.description') }}</span>
        <el-input
          v-model="currentPassword"
          type="password"
          :placeholder="$t('message.account.securityCenter.passwordVerifyDialog.placeholder')"
          class="mb-6"
          show-password
          style="width: 100%;"
        />
        <div class="flex justify-end items-end w-full">
          <el-button
            type="primary"
            :disabled="!currentPassword"
            class="w-auto !rounded-full"
            @click="onPasswordVerify"
          >{{ $t('message.account.securityCenter.passwordVerifyDialog.continue') }}</el-button>
        </div>
      </div>
    </el-dialog>
    <el-dialog
      :visible.sync="emailVerifyDialogVisible"
      width="400px"
      @close="closeEmailDialog"
      class="email-verify-dialog"
      custom-class="!rounded-[10px]"
    >
      <div class="flex flex-col items-start py-8 w-full">
        <span class="text-[20px] font-semibold text-gray-500 mb-2">2/2</span>
        <span class="text-[20px] font-semibold mb-2">{{ $t('message.account.securityCenter.emailVerifyDialog.title') }}</span>
        <span class="text-[#929292] text-[15px] mb-6">
          {{ $t('message.account.securityCenter.emailVerifyDialog.description1') }} 198****533@q****m {{ $t('message.account.securityCenter.emailVerifyDialog.description2') }}
        </span>
        <div class="flex gap-4 mb-4 w-full">
          <template v-for="(idx) in 6">
            <el-input
             :key="idx"
              v-model="emailCode[idx]"
              maxlength="1"
              class="w-12 h-12 text-center"
              style="text-align:center;"
              @input="focusNext(idx)"
            />
          </template>
        </div>
        <div class="flex justify-between w-full mb-6">
          <span 
            class="text-[15px] text-[#929292] cursor-pointer"
            @click="showOtherVerifyDialog"
          >{{ $t('message.account.securityCenter.emailVerifyDialog.other') }}</span>
          <span class="text-[15px] text-[#929292] cursor-pointer" @click="resendCode" :style="{ color: emailCodeTimer === 0 ? '#4285F4' : '#929292' }">
            {{ $t('message.account.securityCenter.emailVerifyDialog.sendCode') }}({{ emailCodeTimer }}s)
          </span>
        </div>
        <el-button
          type="primary"
          :disabled="emailCode.join('').length !== 6"
          class="w-full !rounded-full"
          @click="onEmailVerify"
        >{{ $t('message.account.securityCenter.emailVerifyDialog.confirm') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog
      :visible.sync="otherVerifyDialogVisible"
      width="400px"
      @close="otherVerifyDialogVisible = false"
      class="other-verify-dialog"
      custom-class="!rounded-[10px]"
    >
      <div class="flex flex-col py-8 w-full">
        <div class="flex items-center mb-6">
          <i class="el-icon-arrow-left text-[20px] mr-2 cursor-pointer" @click="otherVerifyDialogVisible = false"></i>
          <span class="text-[18px] font-semibold">{{ $t('message.account.securityCenter.otherVerifyDialog.title') }}</span>
        </div>
        <div class="bg-[#FAFAFA] rounded-[12px] px-6 py-4 flex items-center justify-between mb-6 cursor-pointer">
          <div class="flex items-center">
            <img src="~@/assets/images/account/icon6.png" class="w-6 h-6 mr-3" />
            <span class="text-[16px] font-semibold">{{ $t('message.account.phoneNumber') }}</span>
          </div>
          <i class="el-icon-arrow-right text-[18px]"></i>
        </div>
        <div class="bg-[#F6F6F6] rounded-[8px] px-4 py-3 flex items-center text-[#929292] text-[14px]">
          <i class="el-icon-info mr-2"></i>
          {{ $t('message.account.securityCenter.otherVerifyDialog.description') }}
        </div>
      </div>
    </el-dialog>
  </main>
</template>
<script>
export default {
  name: "AccountSecurityCenter",
  components: {
},
  data() {
    return {
      // 交易权限
      transactionAuthorityDialogVisible:false,
      passwordVerifyDialogVisible: false,
      currentPassword: '',
      emailVerifyDialogVisible: false,
      emailCode: ['', '', '', '', '', ''],
      emailCodeTimer: 60,
      emailCodeTimerId: null,
      otherVerifyDialogVisible: false,
    };
  },
  created() {
  },
  methods: {
    goToEditEmail() {
      const target = '/account/securityCenter/editEmail';
      if (this.$route.path !== target) {
        this.$router.push(target);
      }
    },
    goToAuthApp() {
      const target = '/account/securityCenter/authApp';
      if (this.$route.path !== target) {
        this.$router.push(target);
      }
    },
    onPasswordVerify() {
      // Hide password dialog, show email dialog
      this.passwordVerifyDialogVisible = false;
      this.emailVerifyDialogVisible = true;
      this.startEmailCodeTimer();
    },

    onEmailVerify() {
      // TODO: handle email code verification
      this.emailVerifyDialogVisible = false;
      this.emailCode = ['', '', '', '', '', ''];
      this.clearEmailCodeTimer();
      this.$router.push('/account/securityCenter/changePassword');
    },

    focusNext(idx) {
      // Automatically focus next input if current is filled
      if (this.emailCode[idx] && idx < 5) {
        this.$nextTick(() => {
          const inputs = this.$el.querySelectorAll('.email-verify-dialog .el-input__inner');
          if (inputs[idx + 1]) inputs[idx + 1].focus();
        });
      }
    },

    resendCode() {
      if (this.emailCodeTimer === 0) {
        this.emailCodeTimer = 60;
        this.startEmailCodeTimer();
        // TODO: trigger resend code API
      }
    },

    startEmailCodeTimer() {
      this.clearEmailCodeTimer();
      this.emailCodeTimerId = setInterval(() => {
        if (this.emailCodeTimer > 0) {
          this.emailCodeTimer--;
        } else {
          this.clearEmailCodeTimer();
        }
      }, 1000);
    },

    clearEmailCodeTimer() {
      if (this.emailCodeTimerId) {
        clearInterval(this.emailCodeTimerId);
        this.emailCodeTimerId = null;
      }
    },

    closeEmailDialog() {
      this.emailVerifyDialogVisible = false;
      this.clearEmailCodeTimer();
      this.emailCode = ['', '', '', '', '', ''];
      this.emailCodeTimer = 60;
    },

    showOtherVerifyDialog() {
      this.emailVerifyDialogVisible = false;
      this.otherVerifyDialogVisible = true;
    },

    goToFreezeAccount() {
      this.$router.push('/account/securityCenter/freezeAccount');
    },

    goToAntiPhishingManage() {
      const target = '/account/securityCenter/antiPhishingManage';
      if (this.$route.path !== target) {
        this.$router.push(target);
      }
    },
    
  },
};
</script>
<style scoped lang="css">
.transaction-authority-dialog /deep/ .el-dialog__header,
.transaction-authority-dialog /deep/ .el-dialog__footer{
  display: none;
}
.transaction-authority-dialog /deep/ .el-dialog__body{
  padding: 0;
  border-radius: 10px;
}
.transaction-authority-dialog /deep/ .el-tabs__item{
  font-family: PingFang HK;
  font-weight: 500;
  font-size: 18px;
  line-height: 100%;
  letter-spacing: 0%;
  text-transform: uppercase;
  color: #929292;
  display: flex;
  align-items: center;
  padding: 7.5px 0 7.5px 24px;
  width: 160px;
}
.transaction-authority-dialog /deep/ .is-active{
  background-color: #F7F9FC;
  padding-right: 1px;
}
.transaction-authority-dialog /deep/ .el-tabs__nav-scroll{
  padding: 19px 0;
}
.transaction-authority-dialog /deep/ .el-tabs__active-bar{
  /* background-color: black !important; */
  display: none;
}
.transaction-authority-dialog /deep/ .el-tabs__nav-wrap::after{
  z-index: 10;
  background-color: #929292;
  width: 1px !important;
}
  .transaction-authority-dialog /deep/ .el-tabs__header{
  margin-right: 0 !important;
}
.transaction-authority-dialog /deep/ .el-tabs__content{
  padding: 24px 32px;
}
.email-verify-dialog .el-input__inner {
  text-align: center;
  font-size: 24px;
  height: 48px;
  width: 48px;
  border-radius: 8px;
}
</style>
