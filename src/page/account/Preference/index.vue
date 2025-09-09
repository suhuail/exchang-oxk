<template>
  <div class="w-full px-32">
    <div class="w-full p-8">
      <p class="text-[30px] font-bold mt-4">{{$t('message.account.preference.title')}}</p>
      <hr class="w-full mt-12" />
      <div class="w-3/5 flex flex-col gap-8 mt-16">
        <LanguageSetting />
        <CurrencySetting />
        <ChartColorSetting />
        <TimeZoneSetting />
      </div>
    </div>
  </div>
</template>
<script>
import LanguageSetting from "./languageSetting";
import CurrencySetting from "./currencySetting";
import ChartColorSetting from "./chartColorSetting";
import TimeZoneSetting from "./timeZoneSetting";
export default {
  name: "Preference",
  data() {
    return {};
  },
  components: {
    LanguageSetting,
    CurrencySetting,
    ChartColorSetting,
    TimeZoneSetting,
  },
};
</script>
