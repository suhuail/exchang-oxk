<template>
    <main class="change-password-page w-[600px] mt-[40px] ml-[80px] flex flex-col">
        <div class="flex items-center gap-[13px] text-[20px]">
            <span class="text-[#929292]">{{$t("message.account.securityCenter.title")}}</span>
            <i class="el-icon-arrow-right text-[#000000]"></i>
            <span class="text-[#000000]">{{$t("message.account.securityCenter.changePassword.title")}}</span>
        </div>
      <h1 class="text-[32px] font-bold mb-10">{{$t("message.account.securityCenter.changePassword.title")}}</h1>
  
      <div class="mb-6">
        <div class="font-semibold mb-2">{{$t("message.account.securityCenter.changePassword.newPassword")}}</div>
        <el-input
          v-model="newPassword"
          type="password"
          :placeholder="$t('message.account.securityCenter.changePassword.newPasswordPlaceholder')"
          show-password
          class="mb-2"
        />
        <div class="text-[15px] mt-2">
          <div class="mb-1" :class="{'text-[#F56C6C]': !validLength, 'text-[#67C23A]': validLength}">
            <span>{{ validLength ? '✔' : '✖' }}</span>
            {{$t('message.account.securityCenter.changePassword.validPassword1')}}
          </div>
          <div class="mb-1" :class="{'text-[#F56C6C]': !validLower, 'text-[#67C23A]': validLower}">
            <span>{{ validLower ? '✔' : '✖' }}</span>
            {{$t('message.account.securityCenter.changePassword.validPassword2')}}
          </div>
          <div class="mb-1" :class="{'text-[#F56C6C]': !validUpper, 'text-[#67C23A]': validUpper}">
            <span>{{ validUpper ? '✔' : '✖' }}</span>
            {{$t('message.account.securityCenter.changePassword.validPassword3')}}
          </div>
          <div class="mb-1" :class="{'text-[#F56C6C]': !validNumber, 'text-[#67C23A]': validNumber}">
            <span>{{ validNumber ? '✔' : '✖' }}</span>
            {{$t('message.account.securityCenter.changePassword.validPassword4')}}
          </div>
          <div class="mb-1" :class="{'text-[#F56C6C]': !validSymbol, 'text-[#67C23A]': validSymbol}">
            <span>{{ validSymbol ? '✔' : '✖' }}</span>
            {{$t('message.account.securityCenter.changePassword.validPassword5')}}
          </div>
        </div>
      </div>
  
      <div class="mb-8">
        <div class="font-semibold mb-2">{{$t('message.account.securityCenter.changePassword.confirmPassword')}}</div>
        <el-input
          v-model="confirmPassword"
          type="password"
          :placeholder="$t('message.account.securityCenter.changePassword.confirmPasswordPlaceholder')"
          show-password
        />
      </div>
  
      <el-button
        type="primary"
        :disabled="!canSubmit"
        class="w-full"
        @click="submit"
      >{{$t('message.account.securityCenter.changePassword.confirm')}}</el-button>
    </main>
  </template>
  
  <script>
  export default {
    name: "ChangePassword",
    data() {
      return {
        newPassword: '',
        confirmPassword: '',
      };
    },
    computed: {
      validLength() {
        return this.newPassword.length >= 8 && this.newPassword.length <= 32;
      },
      validLower() {
        return /[a-z]/.test(this.newPassword);
      },
      validUpper() {
        return /[A-Z]/.test(this.newPassword);
      },
      validNumber() {
        return /\d/.test(this.newPassword);
      },
      validSymbol() {
        return /[!@#$%]/.test(this.newPassword);
      },
      canSubmit() {
        return (
          this.validLength &&
          this.validLower &&
          this.validUpper &&
          this.validNumber &&
          this.validSymbol &&
          this.newPassword === this.confirmPassword
        );
      }
    },
    methods: {
      submit() {
        // TODO: handle password change API
        this.$message.success('密码修改成功！');
        // Optionally redirect or close the page
      }
    }
  };
  </script>
  
  <style scoped>
  .change-password-page .el-input {
    width: 100%;
  }
  </style>