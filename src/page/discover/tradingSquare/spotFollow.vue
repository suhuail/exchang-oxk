<template>
  <div>
    <div class="flex justify-between">
      <div class="flex gap-[8px]">
        <div
          v-for="(item, index) in sortList"
          :key="index"
          class="flex items-center text-[#929292] rounded-[4px] text-[18px] p-[8px] cursor-pointer"
          :class="{ 'text-white bg-[#121212]': activeSort === item.value }"
          @click="handleTabClick(item.value)"
        >
          {{ item.name }}
        </div>
      </div>
      <div
        class="flex items-center gap-[5px] text-[18px] font-[500] text-white"
      >
        <img src="/images/icons/filter.svg" alt="" class="w-[20px] h-[20px]" />
        <span>{{ $t("message.discover.screening") }}</span>
      </div>
    </div>
    <div class="mt-[30px] flex justify-between flex-wrap gap-[30px]">
      <div
        v-for="(item, index) in 6"
        :key="index"
        class="w-[500px] py-[30px] px-[20px] rounded-[20px] bg-[#121212]"
      >
        <div class="flex justify-between items-center">
          <div class="flex items-center gap-[14px]">
            <img
              src="/images/sample.png"
              alt=""
              class="w-[54px] h-[54px] rounded-full"
            />
            <div class="flex flex-col gap-[5px]">
              <p class="text-white text-[24px] font-[500]">未来可期123</p>
              <span
                class="rounded-[5px] w-[43px] h-[27px] bg-[#B9F547] text-[14px] text-black flex items-center justify-center"
                >Lvl3</span
              >
            </div>
          </div>
          <div
            class="w-[100px] h-[46px] bg-[#1d1d1d] flex justify-center items-center rounded-[23px] text-white text-[16px] font-[500]"
          >
            <span>{{ $t("message.discover.follow") }}</span>
          </div>
        </div>
        <div class="flex justify-between items-end mt-[30px]">
          <div>
            <p class="text-[15px] font-[500] text-[#929292]">
              近 90 日交易员收益
            </p>
            <p class="text-[30px] text-[#31BD65] font-[500]">+127.08%</p>
            <p class="text-[15px] font-[500] text-white">+$165,992.53</p>
          </div>
          <div class="w-[180px] h-[65px]">
            <!-- graph -->
          </div>
        </div>
        <div class="mt-[22px] flex flex-col gap-[7px]">
          <div class="flex justify-between text-[15px] font-[500] text-white">
            <span class="text-[#929292]">跟单人数</span>
            <span>625<span class="text-[#929292]">/1,200</span></span>
          </div>
          <div class="flex justify-between text-[15px] font-[500] text-white">
            <span class="text-[#929292]">跟单规模</span>
            <span>$890,829.17</span>
          </div>
          <div class="flex justify-between text-[15px] font-[500] text-white">
            <span class="text-[#929292]">带单天数</span>
            <span>172</span>
          </div>
        </div>
        <div class="mt-[30px] flex gap-[5px]">
          <div class="w-1/2">
            <div class="h-[4px] w-full bg-[#bcff2f]"></div>
            <div class="flex items-center mt-[5px] gap-[5px]">
              <img
                src="/images/icons/btc.svg"
                alt=""
                class="w-[18px] h-[18px]"
              />
              <p class="text-[#929292]">BTC</p>
            </div>
          </div>
          <div class="w-1/2">
            <div class="h-[4px] w-full bg-[#1d1d1d]">
              <div class="h-[4px] w-[50%] bg-[#bcff2f]"></div>
            </div>
            <div class="flex items-center mt-[5px]">
              <div class="w-[50%] flex items-center gap-[5px]">
                <img
                  src="/images/icons/btc.svg"
                  alt=""
                  class="w-[18px] h-[18px]"
                />
                <p class="text-[#929292]">BTC</p>
              </div>
              <div class="flex">
                <img
                  v-for="(item, index) in 3"
                  :key="index"
                  src="/images/icons/btc.svg"
                  alt=""
                  class="w-[18px] h-[18px] ml-[-5px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="mt-[30px] mb-[30px] flex justify-center">
      <el-pagination layout="prev, pager, next" :total="1000"></el-pagination>
    </div>
  </div>
</template>
<script>
export default {
  name: "spotFollow",
  data() {
    return {
      sortList: [
        {
          name: this.$t("message.discover.comprehensiveSort"),
          value: "comprehensiveSort",
        },
        {
          name: this.$t("message.discover.yieldRate"),
          value: "yieldRate",
        },
        {
          name: this.$t("message.discover.yieldAmount"),
          value: "yieldAmount",
        },
        {
          name: this.$t("message.discover.winRate"),
          value: "winRate",
        },
        {
          name: this.$t("message.discover.followOrderSize"),
          value: "followOrderSize",
        },
        {
          name: this.$t("message.discover.currentFollowUser"),
          value: "currentFollowUser",
        },
        {
          name: this.$t("message.discover.followUserYield"),
          value: "followUserYield",
        },
      ],
      activeSort: "comprehensiveSort",
    };
  },
  methods: {
    handleTabClick(value) {
      this.activeSort = value;
    },
  },
};
</script>
<style></style>
