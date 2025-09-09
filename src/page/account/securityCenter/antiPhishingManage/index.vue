<template>
    <main class="anti-phishing-manage-page max-w-[95vw] w-full sm:w-[600px] md:w-[900px] lg:w-[1200px] xl:w-[1630px] mx-auto mt-8 flex flex-col px-4">
        <div class="flex items-center gap-3 text-lg sm:text-xl mt-4">
            <span class="text-[#929292]">{{$t("message.account.securityCenter.title")}}</span>
            <i class="el-icon-arrow-right text-[#000000]"></i>
            <span class="text-[#000000]">{{$t("message.account.securityCenter.antiPhising.title")}}</span>
        </div>
        <h2 class="text-2xl sm:text-3xl font-semibold mt-8 mb-4">{{ $t('message.account.securityCenter.antiPhising.updateAntiPhishing') }}</h2>
        <a class="text-[#4285F4] text-base mb-6" href="https://support.example.com/anti-phishing" target="_blank">{{ $t('message.account.learnMore') }}</a>
        <el-form label-position="top">
            <el-form-item :label="$t('message.account.securityCenter.antiPhising.title')">
                <el-input 
                    v-model="antiPhishingCode" 
                    :placeholder="$t('message.account.securityCenter.antiPhising.placeholder')" 
                    maxlength="20"
                    class="w-full max-w-xs"
                />
            </el-form-item>
            <div class="mb-4 text-[#929292] text-sm">
                <div>✔ 1~20 {{ $t('message.account.securityCenter.antiPhising.characters') }}</div>
                <div>✔ {{ $t('message.account.securityCenter.antiPhising.lettersOrNumbers') }}</div>
            </div>
            <el-button type="primary" disabled class="w-full sm:w-auto">{{ $t('message.account.securityCenter.antiPhising.submit') }}</el-button>
        </el-form>
    </main>
</template>
  
<script>
export default {
    name: "AntiPhishingManage",
    data() {
        return {
            antiPhishingCode: ''
        }
    }
};
</script>
<style>
.anti-phishing-manage-page {
  width: 100%;
  max-width: 1630px;
  margin: 0 auto;
  padding: 0 1rem;
}
@media (max-width: 600px) {
  .anti-phishing-manage-page {
    max-width: 100vw;
    padding: 0 0.5rem;
  }
  .el-input,
  .el-button {
    width: 100% !important;
    min-width: 0;
  }
}
</style>