<template>
  <div class="w-full p-7 flex justify-between items-center border">
    <div class="flex flex-col gap-1">
      <p class="text-[24px]">{{$t('message.account.language')}}</p>
      <p class="text-[15px] text-mutedblack">
        {{$t('message.account.preference.languageDescription')}}
      </p>
    </div>
    <el-select v-model="value" :placeholder="$t('message.account.preference.simplifiedChinese')">
      <el-option
        v-for="item in options"
        :key="item.value"
        :label="item.label"
        :value="item.value"
      >
      </el-option>
    </el-select>
  </div>
</template>
<script>
export default {
  name: "LanguageSetting",
  data() {
    return {
      options: [
        { value: "English", label: "English" },
        { value: "简体中文", label: this.$t('message.account.preference.simplifiedChinese') },
      ],
      value: "",
    };
  },
  components: {},
};
</script>
