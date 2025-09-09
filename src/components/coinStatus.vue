<template>
  <div
    class="w-full flex justify-between items-center gap-[20px] border-b-[1px] border-[#CACED3] pb-[13px]"
  >
    <i
      class="el-icon-arrow-left cursor-pointer"
      @click="handleClick('left')"
    ></i>
    <div class="w-full flex gap-[20px] overflow-hidden scroll-smooth" ref="ne">
      <div
        v-for="item in coinList"
        :key="item.name"
        class="flex items-center gap-[5px] w-[300px]"
      >
        <div class="flex gap-[2px]">
          <i
            :class="
              item.change < 0
                ? 'el-icon-caret-bottom text-[#E65372]'
                : 'el-icon-caret-top text-[#31BD65]'
            "
            class="text-[20px]"
          ></i>
          <div>
            <p class="text-[18px]/[25px] text-black font-[500]">
              {{ item.name }}
            </p>
            <p class="text-[17px]/[24px] text-black whitespace-nowrap">
              {{ item.time }}
            </p>
          </div>
        </div>
        <div class="flex flex-col">
          <p
            :class="
              item.change < 0
                ? 'text-[#E65372] whitespace-nowrap'
                : 'text-[#31BD65] whitespace-nowrap'
            "
          >
            {{ item.type }}
          </p>
          <p
            :class="
              item.change < 0
                ? 'text-[#E65372] whitespace-nowrap'
                : 'text-[#31BD65] whitespace-nowrap'
            "
          >
            {{ item.change > 0 ? "+" : "" }}{{ item.change }}%
          </p>
        </div>
      </div>
    </div>
    <div class="w-[100px] flex gap-[10px] items-center">
      <i
        class="el-icon-arrow-right cursor-pointer"
        @click="handleClick('right')"
      ></i>
      <span class="cursor-pointer text-[#4285F4]">{{
        $t("message.discover.update")
      }}</span>
    </div>
  </div>
</template>
<script>
export default {
  name: "coinStatus",
  methods: {
    handleClick(direction) {
      if (direction === "left") {
        this.$refs.ne.scrollLeft -= 100;
      } else {
        this.$refs.ne.scrollLeft += 100;
      }
    },
  },
  data() {
    return {
      coinList: [
        {
          name: "ERN/USDT",
          type: "5 分钟跌幅",
          change: -3.24,
          time: "03/14 01:18",
        },
        {
          name: "ERN/USDT",
          type: "5 分钟跌幅",
          change: -2.21,
          time: "03/14 01:18",
        },
        {
          name: "LAMB/USDT",
          type: "大单买入",
          change: 2.24,
          time: "03/14 01:16",
        },
        {
          name: "ERN/USDT",
          type: "5 分钟跌幅",
          change: -3.24,
          time: "03/14 01:18",
        },
        {
          name: "ERN/USDT",
          type: "5 分钟跌幅",
          change: -2.21,
          time: "03/14 01:18",
        },
        {
          name: "LAMB/USDT",
          type: "大单买入",
          change: 2.24,
          time: "03/14 01:16",
        },
        {
          name: "ERN/USDT",
          type: "5 分钟跌幅",
          change: -3.24,
          time: "03/14 01:18",
        },
        {
          name: "ERN/USDT",
          type: "5 分钟跌幅",
          change: -2.21,
          time: "03/14 01:18",
        },
        {
          name: "LAMB/USDT",
          type: "大单买入",
          change: 2.24,
          time: "03/14 01:16",
        },
        {
          name: "ERN/USDT",
          type: "5 分钟跌幅",
          change: -3.24,
          time: "03/14 01:18",
        },
        {
          name: "ERN/USDT",
          type: "5 分钟跌幅",
          change: -2.21,
          time: "03/14 01:18",
        },
        {
          name: "LAMB/USDT",
          type: "大单买入",
          change: 2.24,
          time: "03/14 01:16",
        },
      ],
    };
  },
};
</script>
