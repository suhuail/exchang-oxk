<template>
  <div>
    <div class="flex gap-[10px]">
      <span
        v-for="(item, index) in tabs"
        :key="index"
        :class="[
          'text-[18px] font-[500] text-[#929292] p-[10px] cursor-pointer',
          activeTab === item.value
            ? 'text-white bg-[#1a1a1a] rounded-[5px]'
            : '',
        ]"
        @click="handleTabClick(item.value)"
      >
        {{ item.name }}
      </span>
    </div>
    <div
      v-if="activeTab === 'dynamic'"
      class="mt-[30px] flex flex-wrap justify-between mb-[50px]"
    >
      <div
        v-for="(item, index) in 2"
        :key="index"
        class="py-[29px] px-[21px] w-[670px] border-[1px] border-[#242424] rounded-[10px]"
      >
        <div class="flex justify-between">
          <img
            src="/images/sample.png"
            alt=""
            class="w-[44px] h-[44px] rounded-full"
          />
          <div
            class="py-[6px] px-[21px] text-[14px] text-white border-[1px] border-[#929292] rounded-[30px] flex items-center cursor-pointer"
          >
            {{ $t("message.discover.focus") }}
          </div>
        </div>
        <div class="flex flex-col gap-[4px]">
          <p class="text-[20px] text-white font-[500]">跟故事说再见</p>
          <p class="text-[14px] text-[#929292]">
            {{ $t("message.discover.risk")
            }}<span class="text-[#31bd65] ml-[5px]">低</span>
          </p>
        </div>
        <div class="w-full flex justify-center mt-[43px]">
          <!-- chart -->
          <lineChartForDynamic width="670px" height="40px" />
        </div>
      </div>
    </div>
    <div v-if="activeTab === 'topTrader'" class="mt-[30px] mb-[50px]">
      <div class="flex justify-between items-center">
        <div class="flex gap-[10px] text-[24px] text-white items-center">
          <i class="el-icon-s-data"></i>
          <span>{{ $t("message.discover.tradingExpert") }}</span>
        </div>
        <div class="flex gap-[10px] items-center text-[18px] text-white">
          <span>{{ $t("message.discover.viewMore") }}</span>
          <i class="el-icon-arrow-right"></i>
        </div>
      </div>
      <div class="flex flex-wrap justify-between mt-[20px] gap-[20px]">
        <div
          v-for="(item, index) in 8"
          :key="index"
          class="py-[29px] px-[21px] w-[320px] border-[1px] border-[#242424] rounded-[10px]"
        >
          <div class="flex justify-between">
            <img
              src="/images/sample.png"
              alt=""
              class="w-[44px] h-[44px] rounded-full"
            />
            <div
              class="py-[6px] px-[21px] text-[14px] text-white border-[1px] border-[#929292] rounded-[30px] flex items-center cursor-pointer"
            >
              {{ $t("message.discover.focus") }}
            </div>
          </div>
          <div class="flex flex-col gap-[4px]">
            <p class="text-[20px] text-white font-[500]">林小宝哥</p>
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
    </div>
  </div>
</template>
<script>
import lineChartForDynamic from "@/components/lineChartForDynamic.vue";
export default {
  name: "more",
  components: {
    lineChartForDynamic,
  },
  data() {
    return {
      tabs: [
        {
          name: this.$t("message.discover.dynamic"),
          value: "dynamic",
        },
        {
          name: this.$t("message.discover.topTrader"),
          value: "topTrader",
        },
      ],
      activeTab: "dynamic",
    };
  },
  methods: {
    handleTabClick(value) {
      this.activeTab = value;
    },
  },
};
</script>
