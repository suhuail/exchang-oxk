<template>
  <main class="overview-page w-[1630px] mt-[34px] mx-auto flex flex-col">
    <span class="text-[32px] font-semibold">{{$t('message.account.profile.title')}}</span>
    <div class="flex gap-[74px] mt-[56px]">
      <div class="w-[129px] h-[129px] rounded-full relative">
        <img class="w-full h-full" src="~@/assets/images/account/avatar.png" />
        <button
          class=" right-0 bottom-0 w-[42px] h-[42px] border border-[#D9D9D9] absolute bg-white rounded-full overflow-hidden flex justify-center items-center"
        >
          <i class="el-icon-edit-outline text-[12px]"></i>
        </button>
      </div>
      <div class="w-[816px] flex flex-col">
        <span class="text-[24px] font-semibold">{{$t('message.account.profile.personalInfo')}}</span>
        <div
          class="flex items-center py-[23.5px] border-b border-[#929292] text-[18px]"
        >
          <span class="w-[242px] "> {{$t('message.account.profile.nickName')}} </span>
          <span class="flex-1 text-[#929292]">188***@qq.com</span>
          <el-button type="default" round>{{$t('message.account.change')}}</el-button>
        </div>
        <div class="flex items-center py-[23.5px] text-[18px]">
          <span class="w-[242px] "> UID </span>
          <span class="flex-1 text-[#929292]">638762887049567494</span>
          <el-button type="default" round>{{$t('message.account.copy')}}</el-button>
        </div>

        <span class="mt-[18px] text-[24px] font-semibold">{{$t('message.account.verificationInfo')}}</span>

        <div
          class="flex items-center py-[23.5px] border-b border-[#929292] text-[18px]"
        >
          <span class="w-[242px] "> {{$t('message.account.idVerification')}} </span>
          <span class="flex-1 text-[#929292] flex items-center gap-[10px]">
            <img
              class="w-[24px] h-[24px]"
              src="~@/assets/images/account/安全.png"
            />
            {{$t('message.account.verified')}}
          </span>
          <el-button type="default" round> {{$t('message.account.viewDetail')}} </el-button>
        </div>
        <div class="flex items-center py-[23.5px] text-[18px]">
          <span class="w-[242px] "> {{$t('message.account.countryRegion')}} </span>
          <span class="flex-1 text-[#929292]">{{$t('message.account.china')}}</span>
          <el-button type="default" round>{{$t('message.account.viewDetail')}}</el-button>
        </div>

        <span class="mt-[18px] text-[24px] font-semibold">{{$t('message.account.profile.accountDetails')}}</span>

        <div
          class="flex items-center py-[23.5px] border-b border-[#929292] text-[18px]"
        >
          <span class="w-[242px] "> {{$t('message.account.email')}} </span>
          <span class="flex-1 text-[#929292] flex items-center gap-[10px]">
            188***@qq.com
          </span>
          <el-button type="default" round @click="$router.push({ name: 'editEmail' })">{{$t('message.account.change')}}</el-button>
        </div>

        <div
          class="flex items-center py-[23.5px] border-b border-[#929292] text-[18px]"
        >
          <span class="w-[242px] "> {{$t('message.account.phoneNumber')}} </span>
          <span class="flex-1 text-[#929292] flex items-center gap-[10px]">
            ****772
          </span>
          <el-button type="default" round>{{$t('message.account.change')}}</el-button>
        </div>

        <div
          class="flex items-center py-[23.5px] border-b border-[#929292] text-[18px]"
        >
          <span class="w-[242px] "> {{$t('message.account.profile.linkedAccount')}} </span>
          <span class="flex-1 text-[#929292] flex items-center gap-[10px]">
            --
          </span>
          <el-button type="default" round>{{$t('message.account.linkNow')}}</el-button>
        </div>

        <div
          class="flex items-center py-[23.5px] text-[18px]"
        >
          <span class="w-[242px] "> {{$t('message.account.tradingFeeTier')}} </span>
          <span class="flex-1 text-[#929292] flex items-center gap-[10px]">
            Level 1
          </span>
          <el-button type="default" round>{{$t('message.account.viewDetail')}}</el-button>
        </div>
      </div>
    </div>
  </main>
</template>
<script>
export default {
  name: "AccountProfile",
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
<style scoped lang="css"></style>
