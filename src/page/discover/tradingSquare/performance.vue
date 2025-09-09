<template>
  <div class="w-full flex gap-[40px]">
    <div class="w-[490px] flex flex-col gap-[20px]">
      <div
        class="w-full py-[34px] px-[37px] border-[1px] border-[#f3f3f3] rounded-[20px]"
      >
        <div class="flex items-center gap-[10px]">
          <p class="text-[30px] font-[500]">带单情况</p>
          <el-select v-model="value" placeholder="请选择">
            <el-option label="选项1" value="1"></el-option>
            <el-option label="选项2" value="2"></el-option>
            <el-option label="选项3" value="3"></el-option>
          </el-select>
        </div>
        <div
          class="w-full max-w-xl h-5 bg-[#929292] rounded-full overflow-hidden relative mt-[39px]"
        >
          <div
            class="h-full bg-[#31b56d] w-[65%] absolute top-0 transform skew-x-[-12deg] border-r-[5px] border-white"
          ></div>
        </div>
        <div class="flex justify-between items-center mt-[20px]">
          <p class="text-[20px] text-[#929292]">
            盈利天数 <span class="text-[#31b56d]">11</span>
          </p>
          <p class="text-[20px] text-[#929292]">
            盈利天数 <span class="text-black">8</span>
          </p>
        </div>
        <div class="flex flex-col gap-[36px] mt-[36px]">
          <div class="flex justify-between items-center">
            <p class="text-[20px] text-[#929292]">胜率</p>
            <p class="text-[20px] text-black">57.89%</p>
          </div>
          <div class="flex justify-between items-center">
            <p class="text-[20px] text-[#929292]">盈亏比</p>
            <p class="text-[20px] text-black">2.98:1</p>
          </div>
          <div class="flex justify-between items-center">
            <p class="text-[20px] text-[#929292]">平均仓位价值</p>
            <p class="text-[20px] text-black">59,497.85</p>
          </div>
        </div>
      </div>

      <div
        class="w-full py-[34px] px-[37px] border-[1px] border-[#f3f3f3] rounded-[20px]"
      >
        <div class="flex items-center gap-[10px]">
          <p class="text-[30px] font-[500]">带单员总览</p>
        </div>
        <div class="flex flex-col gap-[36px] mt-[36px]">
          <div class="flex justify-between items-center">
            <p class="text-[20px] text-[#929292]">带单天数</p>
            <p class="text-[20px] text-black">25</p>
          </div>
          <div class="flex justify-between items-center">
            <p class="text-[20px] text-[#929292]">交易员带单资产 (USDT)</p>
            <p class="text-[20px] text-black">24,091.87</p>
          </div>
          <div class="flex justify-between items-center">
            <p class="text-[20px] text-[#929292]">带单规模</p>
            <p class="text-[20px] text-black">104,094.76</p>
          </div>
          <div class="flex justify-between items-center">
            <p class="text-[20px] text-[#929292]">带单规模</p>
            <p class="text-[20px] text-black">1,669.34</p>
          </div>
          <div class="flex justify-between items-center">
            <p class="text-[20px] text-[#929292]">跟单人数</p>
            <p class="text-[20px] text-black">236/300</p>
          </div>
          <div class="flex justify-between items-center">
            <p class="text-[20px] text-[#929292]">分润比例</p>
            <p class="text-[20px] text-black">10%</p>
          </div>
        </div>
      </div>

      <div
        class="w-full py-[34px] px-[37px] border-[1px] border-[#f3f3f3] rounded-[20px]"
      >
        <div class="flex items-center justify-between">
          <p class="text-[30px] font-[500]">跟单用户</p>
          <i class="pi pi-chevron-right text-[#929292]"></i>
        </div>
        <div class="flex flex-col gap-[36px] mt-[36px]">
          <div class="flex justify-between items-center">
            <p class="text-[20px] text-[#929292]">累计跟单用户</p>
            <p class="text-[20px] text-black">475</p>
          </div>
          <div class="flex justify-between items-center">
            <p class="text-[20px] text-[#929292]">近7日人数变化</p>
            <p class="text-[20px] text-black">150(+46.15%)</p>
          </div>
        </div>
        <div class="w-full mt-[20px] border-t border-[#f3f3f3] h-[20px]"></div>
        <div class="flex flex-col">
          <div
            class="h-[98px] flex items-center justify-between"
            v-for="user in userList"
            :key="user.ranking"
          >
            <div class="flex gap-[10px] items-center">
              <img
                v-if="user.ranking === 1"
                src="/images/icons/gold.svg"
                alt=""
                class="w-[34px] h-[34px]"
              />
              <img
                v-else-if="user.ranking === 2"
                src="/images/icons/silver.svg"
                alt=""
                class="w-[34px] h-[34px]"
              />
              <img
                v-else-if="user.ranking === 3"
                src="/images/icons/bronze.svg"
                alt=""
                class="w-[34px] h-[34px]"
              />
              <span v-else class="text-[22px] w-[34px] text-center">{{
                user.ranking
              }}</span>
              <div
                class="w-[60px] h-[60px] rounded-full overflow-hidden border-[1px] border-[#f3f3f3]"
              >
                <img :src="user.avatar" alt="" class="w-[60px] h-[60px]" />
              </div>
              <p class="text-[20px] text-black">{{ user.username }}</p>
            </div>
            <p class="text-[20px] text-[#31BD65]">+{{ user.amount }}</p>
          </div>
        </div>
      </div>
    </div>
    <div class="flex-1 flex flex-col gap-[26px]">
      <div
        class="w-full py-[34px] px-[37px] border-[1px] border-[#f3f3f3] rounded-[20px]"
      >
        <div class="flex items-center justify-between">
          <p class="text-[30px] font-[500]">收益周表现</p>
          <div
            class="py-[2px] px-[5px] bg-[#f3f3f3] rounded-[10px] w-[168px] flex items-center justify-between"
          >
            <div
              class="w-[77px] h-[34px] rounded-[10px] flex items-center justify-center"
            >
              <p class="text-[16px] text-[#929292]">收益率</p>
            </div>
            <div
              class="w-[77px] h-[34px] bg-white rounded-[10px] flex items-center justify-center"
            >
              <p class="text-[16px] text-black">收益额</p>
            </div>
          </div>
        </div>
        <div class="w-full mt-[48px]">
          <WeeklyEarningChart />
        </div>
      </div>
      <div
        class="w-full py-[34px] px-[37px] border-[1px] border-[#f3f3f3] rounded-[20px]"
      >
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-[10px]">
            <p class="text-[30px] font-[500]">收益率</p>
            <el-select v-model="value" placeholder="请选择">
              <el-option label="近1年" value="1"></el-option>
              <el-option label="近6周" value="2"></el-option>
            </el-select>
          </div>
          <div
            class="py-[2px] px-[5px] bg-[#f3f3f3] rounded-[10px] w-[168px] flex items-center justify-between"
          >
            <div
              class="w-[77px] h-[34px] bg-white rounded-[10px] flex items-center justify-center"
            >
              <p class="text-[16px] text-black">收益率</p>
            </div>
            <div
              class="w-[77px] h-[34px] rounded-[10px] flex items-center justify-center"
            >
              <p class="text-[16px] text-[#929292]">收益额</p>
            </div>
          </div>
        </div>
        <p class="text-[30px] text-[#31BD65] mt-[20px] mb-[20px]">+610.15%</p>
        <div class="w-full mt-[48px]">
          <EarningsYieldChart />
        </div>
      </div>
      <div
        class="w-full py-[34px] px-[37px] border-[1px] border-[#f3f3f3] rounded-[20px]"
      >
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-[10px]">
            <p class="text-[30px] font-[500]">币种偏好</p>
          </div>
        </div>
        <div class="w-full mt-[48px]">
          <CurrencyPerformanceChart />
        </div>
      </div>
      <div
        class="w-full py-[34px] px-[37px] border-[1px] border-[#f3f3f3] rounded-[20px]"
      >
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-[10px]">
            <p class="text-[22px] font-[500]">持仓分布</p>
            <el-select v-model="distValue" placeholder="请选择">
              <el-option label="近 30 日" value="1"></el-option>
              <el-option label="近 60 日" value="2"></el-option>
            </el-select>
          </div>
        </div>
        <div class="w-full mt-[48px]">
          <DistributionChart />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import WeeklyEarningChart from "@/components/WeeklyEarningChart.vue";
import EarningsYieldChart from "@/components/EarningsYieldChart.vue";
import CurrencyPerformanceChart from "@/components/CurrencyPerformanceChart.vue";
import DistributionChart from "@/components/DistributionChart.vue";

export default {
  name: "performance",
  components: {
    WeeklyEarningChart,
    EarningsYieldChart,
    CurrencyPerformanceChart,
    DistributionChart,
  },
  data() {
    return {
      value: "1",
      distValue: "1",
      userList: [
        {
          ranking: 1,
          username: "150***5500",
          avatar: "/images/sample.png",
          amount: 1397.02,
        },
        {
          ranking: 2,
          username: "Crazy Throne",
          avatar: "/images/sample.png",
          amount: 956.38,
        },
        {
          ranking: 3,
          username: "奶白的雪子哦",
          avatar: "/images/sample.png",
          amount: 527.43,
        },
        {
          ranking: 4,
          username: "793***@qq.com",
          avatar: "/images/sample.png",
          amount: 500.55,
        },
        {
          ranking: 5,
          username: "hzl***@gmail.c....",
          avatar: "/images/sample.png",
          amount: 343.19,
        },
      ],
    };
  },
};
</script>
