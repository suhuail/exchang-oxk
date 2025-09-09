<template>
  <main
    class="identitya-uthentication-device-page w-[1630px] mx-auto mt-[59px]"
  >
    <div class="w-[593px] flex flex-col">
      <div class="flex items-center gap-[13px] text-[20px]">
        <span class="text-[#929292]">{{$t('message.account.securityCenter.title')}}</span>
        <i class="el-icon-arrow-right text-[#000000]"></i>
        <span class="text-[#000000]">{{$t('message.account.securityCenter.authAppTitle')}}</span>
      </div>
      <span class="mt-[49px] text-[32px] font-semibold">{{$t('message.account.securityCenter.authAppTitle')}}</span>

      <el-steps class="mt-[58px] steps" direction="vertical" :active="active">
        <el-step>
          <div slot="description" class="flex flex-col mt-2">
            <template v-if="active===0">
              <span class="text-[20px] font-semibold">{{$t('message.account.securityCenter.downloadAuthAppTitle')}}</span>
              <span class="text-[16px] mt-[14px]"
                >{{$t('message.account.securityCenter.downloadAuthAppDescription')}}</span
              >
              <div class="flex gap-[94px] mt-[19px]">
                <div class="flex flex-col gap-[5px] items-center">
                  <img
                    class="w-[145px] h-[145px]"
                    src="~@/assets/images/account/qrcode.png"
                  />
                  <span class="text-[18px]">ios</span>
                </div>
                <div class="flex flex-col gap-[5px] items-center">
                  <img
                    class="w-[145px] h-[145px]"
                    src="~@/assets/images/account/qrcode2.png"
                  />
                  <span class="text-[18px]">{{ $t('message.account.securityCenter.android') }}</span>
                </div>
              </div>
              <span class="text-[18px] font-medium mt-[51px] mb-[20px]"
                >{{ $t('message.account.securityCenter.authAppContinueDescription') }}</span
              >
              <div>
                <el-button @click="active++" class="" type="primary" round
                  >{{ $t('message.account.next') }}</el-button
                >
              </div>
            </template>
            <div v-else class="text-[20px] font-semibold flex gap-[12px] text-black">
              {{$t('message.account.securityCenter.downloadAuthAppTitle')}}
              <span class="underline underline-offset-4">{{$t('message.account.viewDetail')}}</span>
            </div>
          </div>
        </el-step>
        <el-step class="mt-4">
          <div slot="description" class="flex flex-col mt-2">
            <template v-if="active===1">
              <span class="text-[20px] font-semibold">{{$t('message.account.securityCenter.scanQRCode')}}</span>
              <span class="text-[16px] mt-[14px]"
                >{{$t('message.account.securityCenter.scanQRCodeDescription')}}</span
              >
              <div class="flex gap-[94px] mt-[19px]">
                <div class="flex flex-col gap-[5px] items-center">
                  <img
                    class="w-[145px] h-[145px]"
                    src="~@/assets/images/account/qrcode.png"
                  />
                </div>
              </div>
              
              <span class="text-[18px] my-4">{{$t('message.account.securityCenter.ifNoScanDescription')}}</span>
              <span class="text-[18px] font-medium mb-4"
                >72iuvfaoutzku4i</span
              >
              <div>
                <el-button @click="active++" class="" type="primary" round
                  >{{ $t('message.account.next') }}</el-button
                >
              </div>
            </template>
            <div v-else class="text-[20px] font-semibold flex gap-[12px]" :class="active > 0 ? 'text-black' : 'text-gray-500'">
              {{$t('message.account.securityCenter.scanQRCode')}}
            </div>
          </div>
        </el-step>
        <el-step class="mt-4">
          <div slot="description" class="flex flex-col mt-2">
            <template v-if="active===2">
              <span class="text-[20px] font-semibold">{{$t('message.account.securityCenter.securityVerification')}}</span>
              <el-form label-position="top" class="mt-4">
                <el-form-item :label="$t('message.account.securityCenter.verifyEmail')">
                  <el-input :placeholder="$t('message.account.securityCenter.newEmailCodeDescription')">
                    <el-button size="small" slot="suffix" type="default" round>{{ $t('message.account.securityCenter.sendCode') }}</el-button>
                  </el-input>
                </el-form-item>

                <el-form-item :label="$t('message.account.securityCenter.phoneCode')">
                  <el-input :placeholder="$t('message.account.securityCenter.phoneCodeDescription')">
                    <el-button size="small" slot="suffix" type="default" round>{{ $t('message.account.securityCenter.sendCode') }}</el-button>
                  </el-input>
                </el-form-item>

                <el-form-item :label="$t('message.account.securityCenter.currentAuthApp')">
                  <el-input :placeholder="$t('message.account.securityCenter.enter6Code')"></el-input>
                </el-form-item>

                <div class="mt-[35px]">
                  <el-button type="info" round>{{$t('message.account.ok')}}</el-button>                  
                </div>
              </el-form>
            </template>
            <div v-else class="text-[20px] font-semibold flex gap-[12px]" :class="active > 1 ? 'text-black' : 'text-gray-500'">
              <span class="text-[20px] font-semibold">{{$t('message.account.securityCenter.securityVerification')}}</span>
            </div>
          </div>
        </el-step>
      </el-steps>
    </div>
  </main>
</template>
<script>
export default {
  name: "IdentityAuthenticationDevice",
  components: {
},
  data() {
    return {
      active: 0
    };
  },
  created() {
  },
  methods: {

  },
};
</script>
<style scoped lang="css">
.steps /deep/ .el-step__line{
  left: 14px;
}
.steps /deep/ .el-step__main{
  color: #FFFFFF;
}
.steps /deep/ .el-step__description{
      align-items: center;
}
 .steps /deep/ .el-step__title{
  display: none;
 }
.steps /deep/ .el-step__head{
  color: #D9D9D9;
}
.steps /deep/ .el-step__icon{
  background-color: #FFFFFF;
  border: 1px solid #D9D9D9;
  width: 30px;
  height: 30px;
}

.steps /deep/ .el-step__head.is-process{
  color: #FFFFFF;
}
.steps /deep/ .is-process .el-step__icon{
  background-color: #000000;
}
</style>
