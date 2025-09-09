<template>
  <div class="p-[19px] w-[450px] border border-[#f3f3f3]">
    <div class="flex justify-between items-center">
      <div class="flex gap-[4px] items-center">
        <span class="text-[18px] font-[500]">{{ title }}</span>
        <span
          class="text-[15px] bg-[#E8E8FD] text-[#4285F4] px-[5px] py-[2px] rounded-sm"
          >现货</span
        >
      </div>
      <div class="cursor-pointer">
        <i class="el-icon-full-screen text-[20px] text-[#929292]"></i>
      </div>
    </div>
    <div class="flex gap-[10px] items-center mt-[20px]">
      <div
        class="text-[18px] font-[400] cursor-pointer text-[#929292] px-[4px] py-[2px]"
        :class="{ 'text-black bg-gray-200': period === 1 }"
        @click="handleClickPeriod(1)"
      >
        {{ $t("message.discover.5min") }}
      </div>
      <div
        class="text-[18px] font-[400] cursor-pointer text-[#929292] px-[4px] py-[2px]"
        :class="{ 'text-black bg-gray-200': period === 2 }"
        @click="handleClickPeriod(2)"
      >
        {{ $t("message.discover.1hour") }}
      </div>
      <div
        class="text-[18px] font-[400] cursor-pointer text-[#929292] px-[4px] py-[2px]"
        :class="{ 'text-black bg-gray-200': period === 3 }"
        @click="handleClickPeriod(3)"
      >
        {{ $t("message.discover.1day") }}
      </div>
    </div>
    <div class="w-full mt-[20px]">
      <slot name="chart"></slot>
    </div>
  </div>
</template>
<script>
export default {
  name: "chartList",
  props: {
    title: {
      type: String,
      default: "",
    },
    period: {
      type: Number,
      default: 1,
    },
  },
  methods: {
    handleClickPeriod(period) {
      this.$emit("handleClickPeriod", period);
    },
  },
};
</script>
