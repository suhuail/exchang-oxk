<template>
  <div class="px-[150px] pt-[20px]">
    <div class="flex gap-[10px] text-[20px]">
      <span class="text-[#929292]">{{ $t("message.discover.topTrader") }}</span>
      <span class="text-[#929292]">&gt;</span>
      <span>{{ $t("message.discover.tradingExpert") }}</span>
    </div>
    <div class="mt-[30px] flex justify-between">
      <span class="text-[30px]">{{
        $t("message.discover.tradingExpert")
      }}</span>
      <el-select
        v-model="selectedOption"
        placeholder="请选择"
        class="w-[200px]"
      >
        <el-option
          v-for="item in options"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
    </div>
    <div class="flex flex-wrap justify-between mt-[20px] gap-[20px]">
      <div
        v-for="(item, index) in 20"
        :key="index"
        class="py-[29px] px-[21px] w-[320px] border-[1px] border-[#f3f3f3] rounded-[10px]"
      >
        <div class="flex justify-between">
          <img
            src="/images/sample.png"
            alt=""
            class="w-[44px] h-[44px] rounded-full"
          />
          <div
            class="py-[6px] px-[21px] text-[14px] text-black border-[1px] border-[#f3f3f3] rounded-[30px] flex items-center cursor-pointer"
          >
            {{ $t("message.discover.focus") }}
          </div>
        </div>
        <div class="flex flex-col gap-[4px]">
          <p class="text-[20px] text-black font-[500]">林小宝哥</p>
          <p class="text-[14px] text-[#929292]">
            {{ $t("message.discover.yieldRate")
            }}<span class="text-[#31bd65] ml-[5px]">+85.37%</span>
          </p>
          <div class="flex items-center">
            <p class="text-[14px] text-[#929292]">
              {{ $t("message.discover.risk") }}
            </p>
            <span
              class="text-[#E65372] rounded-[5px] ml-[5px] bg-[#E6537240] w-[32px] h-[20px] flex justify-center items-center"
              >高
            </span>
          </div>
          <p class="text-[14px] text-[#929292]">
            {{ $t("message.discover.position")
            }}<span class="text-[#E65372] ml-[5px]">空 14.27x</span>
          </p>
        </div>
        <div class="w-full flex justify-center mt-[43px]">
          <!-- chart -->
          <lineChartForDynamic width="280px" height="40px" />
        </div>
      </div>
    </div>
    <div class="flex justify-center mt-[20px] mb-[30px]">
      <el-button>{{ $t("message.discover.viewMore") }}</el-button>
    </div>
  </div>
</template>
<script>
import lineChartForDynamic from "@/components/lineChartForDynamic.vue";
export default {
  name: "tradingExpert",
  components: {
    lineChartForDynamic,
  },
  data() {
    return {
      selectedOption: "yieldRateFromHighToLow",
      options: [
        {
          value: "yieldRateFromHighToLow",
          label: "收益率从高到低",
        },
        {
          value: "userNumberFromHighToLow",
          label: "使用人数从高到低",
        },
      ],
    };
  },
};
</script>
<style>
.el-button {
  background-color: #f3f3f3;
  border: none;
  border-radius: 30px;
}
</style>
