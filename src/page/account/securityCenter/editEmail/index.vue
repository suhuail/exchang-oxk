<template>
  <main class="edit-email-page w-[1630px] mx-auto mt-[59px]">
    <div class="w-[593px] flex flex-col">
      <div class="flex items-center gap-[13px] text-[20px]">
        <span class="text-[#929292]">{{$t("message.account.securityCenter.title")}}</span>
        <i class="el-icon-arrow-right text-[#000000]"></i>
        <span class="text-[#000000]">{{$t("message.account.securityCenter.changeEmail")}}</span>
      </div>
      <span class="text-[30px] font-medium mt-[54px]">{{$t("message.account.securityCenter.changeEmail")}}</span>
      <div
        class="mt-[48px] rounded-[10px] pt-[12px] pr-[17px] pb-[12px] pl-[17px] bg-[#F3F3F3] flex gap-[14px]"
      >
        <i class="el-icon-info text-[24px] text-black"></i>
        <span class="text-[18px]"
          >{{$t("message.account.securityCenter.changeEmailDescription")}}</span
        >
      </div>

      <el-form label-position="top" class="mt-[48px]">
        <el-form-item :label="$t('message.account.securityCenter.newEmail')">
          <el-input :placeholder="$t('message.account.securityCenter.newEmailDescription')"></el-input>
        </el-form-item>
        <el-form-item :label="$t('message.account.securityCenter.newEmailCode')">
          <el-input :placeholder="$t('message.account.securityCenter.newEmailCodeDescription')">
            <el-button size="small" slot="suffix" type="default" round>{{ $t('message.account.securityCenter.sendCode') }}</el-button>
          </el-input>
        </el-form-item>
        <el-form-item :label="$t('message.account.securityCenter.currentEmailCode')">
          <el-input :placeholder="$t('message.account.securityCenter.newEmailCodeDescription')">
            <el-button size="small" slot="suffix" type="default" round>{{ $t('message.account.securityCenter.sendCode') }}</el-button>
          </el-input>
        </el-form-item>

        <el-form-item :label="$t('message.account.securityCenter.phoneCode')">
          <el-input :placeholder="$t('message.account.securityCenter.phoneCodeDescription')">
            <el-button size="small" slot="suffix" type="default" round>{{ $t('message.account.securityCenter.sendCode') }}</el-button>
          </el-input>
        </el-form-item>

        <div class="flex flex-col mt-[35px] gap-[19px]">
          <span class="text-black text-[15px] underline underline-offset-4"
            >{{$t('message.account.securityCenter.verificationUnavailable')}}</span
          >

          <el-button type="info" round>{{$t('message.account.ok')}}</el-button>
        </div>
      </el-form>
    </div>
  </main>
</template>
<script>
export default {
  name: "AccountEditEmail",
  components: {
},
  data() {
    return {

    };
  },
  created() {
  },
  methods: {

  },
};
</script>
<style scoped lang="css">
.edit-email-page /deep/ .el-form-item__label{
  font-family: PingFang HK;
  font-weight: 500;
  font-size: 18px;
  line-height: 100%;
  letter-spacing: 0%;
  text-transform: uppercase;

}
.edit-email-page /deep/ input{

  gap: 10px;
  border-radius: 10px;
  padding-right: 9px;
  padding-left: 9px;
  height: 49px;
  display: flex;
  align-items: center;
  background: #F3F3F3;

  font-family: PingFang HK;
  font-weight: 500;
  font-size: 18px;
  line-height: 100%;
  letter-spacing: 0%;
  text-transform: uppercase;

}
.edit-email-page /deep/ .el-input__suffix{
  display: flex;
  align-items: center;
}
.edit-email-page /deep/ .el-input__suffix button{
  background: transparent;
}
/* .el-tabs__content{} */
</style>
