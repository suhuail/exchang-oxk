<template>
  <div>
    <div class="px-[150px] py-[40px] bg-black">
      <div class="flex gap-[10px] text-[20px]">
        <span class="text-white">{{
          $t("message.discover.contractCopy")
        }}</span>
        <span class="text-[#929292]">&gt;</span>
        <span class="text-[#929292]">{{
          $t("message.discover.highMultipleHighReturn")
        }}</span>
      </div>
      <div class="flex mt-[30px] gap-[25px]">
        <img src="/images/sample.png" class="w-[120px] h-[120px]" />
        <div>
          <div class="flex justify-between">
            <div>
              <div
                class="text-[40px] font-[500] text-white flex gap-[5px] items-center"
              >
                {{ $t("message.discover.highMultipleHighReturn") }}
                <span
                  class="bg-[#B9F547] px-[10px] py-[5px] text-[14px] font-[500] rounded-[5px] text-black"
                >
                  Lvl3
                </span>
              </div>
              <div class="flex items-end mt-[23px] gap-[10px]">
                <span class="text-[20px] text-white">0</span>
                <span class="text-[16px] text-[#929292]">{{
                  $t("message.discover.focus")
                }}</span>
                <span class="text-[20px] text-white">797</span>
                <span class="text-[20px] text-[#929292]">{{
                  $t("message.discover.fans")
                }}</span>
              </div>
            </div>
            <div>
              <div class="flex gap-[21px]">
                <div
                  class="border-[1px] border-white rounded-full text-white text-[20px] flex items-center justify-center w-[60px] h-[60px]"
                >
                  <i class="el-icon-user"></i>
                </div>
                <el-button>{{
                  $t("message.discover.immediatelyFollow")
                }}</el-button>
              </div>
            </div>
          </div>
          <p class="text-[18px] text-[#929292] mt-[10px]">
            真实交易，顺便带单。多轮牛能实战操盘手，初始本金2000u，50倍杠杆楼哈账户目前已经盈利40倍80000u，保证金足够的情况下，选择跟单请耐心，不要主观开平，不然亏钱
            有你，赚钱无你，勿因一两单盈亏而放弃，看最终总收益。
          </p>
        </div>
      </div>
    </div>
    <div class="px-[150px] py-[40px]">
      <div class="w-full border-b-[1px] border-[#929292] pb-[17px]">
        <span
          class="border-b-[4px] border-black pb-[17px] text-[28px] font-[500]"
        >
          {{ $t("message.discover.contractCopy") }}
        </span>
      </div>
      <div class="flex gap-[24px] mt-[25px]">
        <div
          class="px-[10px] py-[8px] rounded-[4px] cursor-pointer"
          :class="[
            ' text-[#929292]',
            activeTab === item.value ? 'text-black bg-[#f3f3f3]' : '',
          ]"
          v-for="(item, index) in tabs"
          :key="index"
          @click="handleTabClick(item.value)"
        >
          {{ item.name }}
        </div>
      </div>
      <div class="mt-[25px]">
        <component :is="activeTab"></component>
      </div>
    </div>
  </div>
</template>

<script>
import currentFollow from "./currentFollow.vue";
import historyFollow from "./historyFollow.vue";
import followUser from "./followUser.vue";
import performance from "./performance.vue";
export default {
  name: "contractCopy",
  components: {
    performance,
    currentFollow,
    historyFollow,
    followUser,
  },
  data() {
    return {
      tabs: [
        {
          name: this.$t("message.discover.followPerformance"),
          value: "performance",
        },
        {
          name: this.$t("message.discover.currentFollow"),
          value: "currentFollow",
        },
        {
          name: this.$t("message.discover.historyFollow"),
          value: "historyFollow",
        },
        {
          name: this.$t("message.discover.followUser"),
          value: "followUser",
        },
      ],
      activeTab: "currentFollow",
    };
  },
  methods: {
    handleTabClick(value) {
      this.activeTab = value;
    },
  },
};
</script>

<style>
.el-button {
  background-color: #b9f547;
  color: black;
  font-size: 20px;
  border-radius: 50px;
  height: 60px;
}
</style>
