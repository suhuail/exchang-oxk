<template>
  <div class="w-full p-7 flex justify-between items-center border">
    <p class="text-[24px]">{{$t('message.account.currency')}}</p>
    <el-select v-model="value" placeholder="USD">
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
  name: "CurrencySetting",
  data() {
    return {
      options: [
        { value: "USD", label: "USD" },
        { value: "RMB", label: "RMB" },
      ],
      value: "",
    };
  },
  components: {},
};
</script>
