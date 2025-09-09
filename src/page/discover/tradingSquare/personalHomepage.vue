<template>
  <div>
    <div class="px-[268px] pt-[30px] pb-[70px] bg-black">
      <div class="flex gap-[10px] text-[20px]">
        <span class="text-[#929292]"> 牛人榜</span>
        <span class="text-[#929292]">&gt;</span>
        <span class="text-white"> 188***@qq.com</span>
      </div>
      <div class="flex mt-[30px] gap-[25px] justify-between">
        <div class="flex items-center gap-[10px]">
          <img
            src="/images/user-avatar.png"
            class="w-[110px] h-[110px] rounded-full"
          />
          <div>
            <p class="text-[36px] text-white">188***@qq.com</p>
            <div class="flex gap-[20px] mt-[20px]">
              <p class="text-[18px] text-white">
                0
                <span class="ml-[10px] text-[16px] text-[#929292]"> 关注 </span>
              </p>
              <p class="text-[18px] text-white">
                0
                <span class="ml-[10px] text-[16px] text-[#929292]"> 粉丝 </span>
              </p>
            </div>
          </div>
        </div>
        <div
          class="w-[123px] h-[54px] bg-white rounded-[100px] flex items-center justify-center text-[18px] text-black"
        >
          设置
        </div>
      </div>
    </div>
    <div class="px-[268px] pt-[30px]">
      <div class="flex justify-between gap-[40px]">
        <div
          class="flex-1 py-[34px] px-[27px] border-[1px] border-[#f3f3f3] rounded-[20px] flex flex-col gap-[33px]"
        >
          <div class="flex items-center gap-[10px]">
            <p class="text-[30px] font-[500]">数据总览</p>
          </div>
          <div class="flex justify-between">
            <div class="flex flex-col gap-[5px]">
              <p class="text-[18px] text-[#929292]">总收益率</p>
              <p class="text-[24px] text-black">+0.00%</p>
            </div>
            <div class="flex flex-col gap-[5px]">
              <p class="text-[18px] text-[#929292]">总收益额</p>
              <p class="text-[24px] text-black">+$0.00</p>
            </div>
          </div>
          <div class="flex flex-col gap-[36px]">
            <div class="flex justify-between items-center">
              <p class="text-[20px] text-[#929292]">资产</p>
              <p class="text-[20px] text-black">$0.00</p>
            </div>
            <div class="flex justify-between items-center">
              <p class="text-[20px] text-[#929292]">入驻时长</p>
              <p class="text-[20px] text-black">0</p>
            </div>
            <div class="flex justify-between items-center">
              <p class="text-[20px] text-[#929292]">最大回撤</p>
              <p class="text-[20px] text-black">0.00%</p>
            </div>
            <div class="flex justify-between items-center">
              <p class="text-[20px] text-[#929292]">胜率</p>
              <p class="text-[20px] text-black">0.00%</p>
            </div>
            <div class="flex justify-between items-center">
              <p class="text-[20px] text-[#929292]">盈亏比</p>
              <p class="text-[20px] text-black">--</p>
            </div>
            <div class="flex justify-between items-center">
              <p class="text-[20px] text-[#929292]">净转入</p>
              <p class="text-[20px] text-black">$0.00</p>
            </div>
          </div>
        </div>
        <div
          class="w-[850px] border-[1px] px-[27px] pt-[27px] pb-[27px] border-[#f3f3f3] rounded-[20px]"
        >
          <div class="flex justify-between">
            <div
              class="py-[2px] px-[5px] bg-[#f3f3f3] rounded-[10px] flex items-center justify-between"
            >
              <div
                class="px-[12px] py-[10px] bg-white rounded-[10px] flex items-center justify-center"
              >
                <p class="text-[16px] text-black">收益率</p>
              </div>
              <div
                class="px-[12px] py-[10px] bg-[#f3f3f3] rounded-[10px] flex items-center justify-center"
              >
                <p class="text-[16px] text-[#929292]">收益额</p>
              </div>
              <div
                class="px-[12px] py-[10px] bg-[#f3f3f3] rounded-[10px] flex items-center justify-center"
              >
                <p class="text-[16px] text-[#929292]">资产</p>
              </div>
            </div>
            <div class="flex gap-[10px] items-center">
              <el-select v-model="value" placeholder="请选择">
                <el-option label="全部" value="1"></el-option>
                <el-option label="近6周" value="2"></el-option>
              </el-select>
              <div
                class="py-[10px] px-[15px] bg-[#f3f3f3] rounded-[10px] flex items-center justify-center"
              >
                <i class="el-icon-setting text-[25px]"></i>
              </div>
            </div>
          </div>
          <div class="mt-[40px] text-[24px] text-black">+0.00%</div>
          <div class="w-full mt-[48px]">
            <FlatPercentageChart />
          </div>
        </div>
      </div>
      <div class="w-full mt-[48px]">
        <div class="w-full border-b border-[#f3f3f3] flex gap-[26px]">
          <div class="pb-[10px] border-b-[2px] border-black">仓位 (0)</div>
          <div class="pb-[10px] text-[#929292]">资产</div>
          <div class="pb-[10px] text-[#929292]">最新操作记录</div>
        </div>
        <div class="w-full flex justify-between mt-[20px] items-center">
          <div class="flex gap-[10px]">
            <div
              class="py-[10px] px-[12px] bg-[#f3f3f3] rounded-[5px] text-black text-[16px]"
            >
              当前仓位
            </div>
            <div
              class="py-[10px] px-[12px] rounded-[5px] text-black text-[16px] text-[#929292]"
            >
              历史仓位
            </div>
          </div>
          <span class="text-[16px] text-[#929292]"> 当前持仓 </span>
        </div>
        <div
          class="w-full flex justify-center mt-[20px] items-center flex-col h-[300px]"
        >
          <img src="/images/search-folder.png" class="w-[102px]" />
          <span class="text-[20px] font-bold text-black mt-[20px]">
            暂无记录
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import FlatPercentageChart from "@/components/FlatPercentageChart.vue";
export default {
  name: "personalHomepage",
  components: {
    FlatPercentageChart,
  },
  data() {
    return {
      userInfo: {},
      value: "1",
    };
  },
};
</script>
