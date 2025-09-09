<template>
  <div class="w-full p-7 flex justify-between items-center border">
    <p class="text-[24px]">{{$t('message.account.preference.timezone')}}</p>
    <el-select v-model="value" placeholder="UTC+8">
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
  name: "TimeZoneSetting",
  data() {
    return {
      options: [
        { value: "4", label: "UTC+4" },
        { value: "5", label: "UTC+5" },
        { value: "6", label: "UTC+6" },
        { value: "7", label: "UTC+7" },
        { value: "8", label: "UTC+8" },
      ],
      value: "",
    };
  },
  components: {},
};
</script>
