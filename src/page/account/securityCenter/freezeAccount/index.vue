<template>
    <main class="freeze-account-page w-[1630px] mx-auto mt-[59px]">
      
      <div class="flex items-center gap-[13px] text-[20px]">
        <span class="text-[#929292]">{{$t("message.account.securityCenter.title")}}</span>
        <i class="el-icon-arrow-right text-[#000000]"></i>
        <span class="text-[#000000]">{{$t("message.account.securityCenter.freezeAccount.title")}}</span>
      </div>
      <div class="flex flex-row justify-between">
        <div class="flex flex-col">
          <span class="text-[32px] font-semibold my-6">{{$t('message.account.securityCenter.freezeAccount.title')}}</span>
          <div class="bg-[#FFF7F3] p-6 rounded mb-8">
            <div class="text-[16px] font-semibold mb-2">{{$t('message.account.securityCenter.freezeAccount.warning')}}</div>
            <ul class="text-[15px] text-[#666] list-disc pl-6 space-y-1">
              <li>{{$t('message.account.securityCenter.freezeAccount.warning1')}}</li>
              <li>{{$t('message.account.securityCenter.freezeAccount.warning2')}}</li>
              <li>{{$t('message.account.securityCenter.freezeAccount.warning3')}}</li>
              <li>{{$t('message.account.securityCenter.freezeAccount.warning4')}}</li>
              <li>{{$t('message.account.securityCenter.freezeAccount.warning5')}}</li>
              <li>{{$t('message.account.securityCenter.freezeAccount.warning6')}}</li>
            </ul>
          </div>
          <div class="bg-white border rounded p-6 mb-8">
            <div class="text-[18px] font-semibold mb-4">{{$t('message.account.securityCenter.freezeAccount.radioLabel')}}</div>
            <el-radio-group v-model="reason" class="flex flex-col space-y-2">
              <el-radio label="1">{{$t('message.account.securityCenter.freezeAccount.radio1')}}</el-radio>
              <el-radio label="2">{{$t('message.account.securityCenter.freezeAccount.radio2')}}</el-radio>
              <el-radio label="3">{{$t('message.account.securityCenter.freezeAccount.radio3')}}</el-radio>
              <el-radio label="4">{{$t('message.account.securityCenter.freezeAccount.radio4')}}</el-radio>
            </el-radio-group>
          </div>
          <el-checkbox v-model="understandConsequences" class="mb-2">
            {{$t('message.account.securityCenter.freezeAccount.checkbox1')}}
          </el-checkbox>
          <el-checkbox v-model="acknowledgeBalance" class="mb-8">
            {{$t('message.account.securityCenter.freezeAccount.checkbox2')}}
          </el-checkbox>
          <el-button
            type="primary"
            :disabled="!understandConsequences || !acknowledgeBalance || !reason"
            class="w-[180px] self-start"
            @click="onFreeze"
          >{{$t('message.account.securityCenter.freezeAccount.title')}}</el-button>
        </div>
        <el-collapse>
          <el-collapse-item :title="$t('message.account.securityCenter.freezeAccount.rightCollapse')">
            <p class="text-[#929292]">{{$t('message.account.securityCenter.freezeAccount.description')}}</p>
          </el-collapse-item>
        </el-collapse>
      </div>
      
    </main>
  </template>
  
  <script>
  export default {
    name: "FreezeAccount",
    data() {
      return {
        reason: '',
        understandConsequences: false,
        acknowledgeBalance: false,
      };
    },
    methods: {
      onFreeze() {
        // TODO: Implement freeze logic or API call
        this.$message.success('$t("message.account.securityCenter.freezeAccount.successMessage")');
        this.$router.push('/account/securityCenter');
      }
    }
  };
  </script>
  
  <style scoped>
  /* Add any custom styles if needed */
  </style>