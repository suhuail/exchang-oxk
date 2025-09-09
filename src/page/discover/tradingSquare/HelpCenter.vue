<template>
  <div>
    <div class="px-[150px] py-[40px] bg-black">
      <div class="flex gap-[10px] text-[20px]">
        <span class="text-white">{{ $t("message.discover.hot") }}</span>
        <span class="text-[#929292]">&gt;</span>
        <span class="text-[#929292]">BTC / USDT</span>
      </div>
      <div class="flex justify-between mt-[60px] mb-[10px]">
        <p class="text-[40px] font-[500] text-white">BTC/USDT</p>
        <div class="flex gap-[18px]">
          <img src="/images/icons/btc.svg" alt="" class="w-[65px] h-[65px]" />
          <img src="/images/icons/eth.svg" alt="" class="w-[65px] h-[65px]" />
        </div>
      </div>
    </div>
    <div class="px-[170px] py-[60px] flex justify-between gap-[36px]">
      <div class="w-[60%] flex flex-col gap-[55px]">
        <div class="border-[1px] border-[#f3f3f3] rounded-[20px] py-[34px] px-[37px]">
          <p class="text-[30px] font-[500]">
            {{ $t("message.discover.strategyDescription") }}
          </p>
          <div class="mt-[20px] text[18px] text-[#929292]">
            马丁格尔策略(DCA)是通过“越跌越买、反弹即盈”的智能策略。通过“越跌越买”来摊薄成本捕捉价格反弹后的收益，帮助用户在震荡行情中稳健获利。简单来说，如果目标币种价格下跌，就会自动地在更低的价格加倍买入，再下跌再买入，持续摊薄持仓成本;这样标的价格只要出现一定反弹，就可以实现整体盈利。无论新手老手，均可一键部署，自动化地将下跌反..
          </div>
          <div class="flex gap-[10px] text-[18px] mt-[20px] items-center">
            {{ $t("message.discover.expand") }}
          </div>
        </div>
        <div class="border-[1px] border-[#f3f3f3] rounded-[20px] py-[34px] px-[37px]">
          <p class="text-[30px] font-[500]">
            {{ $t("message.discover.strategyData") }}
          </p>
          <div class="grid grid-cols-2 gap-[24px] mt-[10px]">
            <div class="h-[100px] flex flex-col justify-center gap-[20px]">
              <p class="text-[18px] text-[#929292] underline">回测年化收益率</p>
              <p class="text-[26px] text-[#31BD65] font-[500]">+179.45%</p>
            </div>
            <div class="h-[100px] flex flex-col justify-center gap-[20px]">
              <p class="text-[18px] text-[#929292] underline">运行时长</p>
              <p class="text-[26px] text-black font-[500]">91日5时36分</p>
            </div>
            <div class="h-[100px] flex flex-col justify-center gap-[20px]">
              <p class="text-[18px] text-[#929292] underline">运行资金(USDT)</p>
              <p class="text-[26px] text-black font-[500]">847,694.21</p>
            </div>
            <div class="h-[100px] flex flex-col justify-center gap-[20px]">
              <p class="text-[18px] text-[#929292] underline">使用人数</p>
              <p class="text-[26px] text-black font-[500]">9,555</p>
            </div>
          </div>
        </div>
        <div class="border-[1px] border-[#f3f3f3] rounded-[20px] py-[34px] px-[37px]">
          <p class="text-[30px] font-[500]">
            {{ $t("message.discover.strategyParameter") }}
          </p>
          <div>
            <candlestickChart />
          </div>
        </div>
        <div class="border-[1px] border-[#f3f3f3] rounded-[20px] py-[34px] px-[37px]">
          <p class="text-[30px] font-[500]">
            {{ $t("message.discover.userList") }}
          </p>
          <div class="mt-[31px] flex flex-col gap-[31px]">
            <div class="py-[11px] px-[7px] flex justify-between items-center bg-[#f3f3f3] rounded-[200px]">
              <div class="flex items-center gap-[10px]">
                <div
                  class="w-[22px] h-[22px] rounded-full bg-[#fbb403] text-black flex items-center justify-center text-[15px]">
                  Y</div>
                <p class="text-[15px] text-[#929292]">yis***@icloud.com 加仓 50.00 USDT</p>
              </div>
              <p class="text-[15px] text-[#929292]">16 分钟前</p>
            </div>
            <div class="flex gap-[49px]">
              <div class="w-full">
                <div class="flex justify-between items-center">
                  <p class="text-[15px] text-[#929292]">排名</p>
                  <p class="text-[15px] text-[#929292]">年化收益率/投入金额 (USDT)</p>
                </div>
                <div class="flex flex-col gap-[37px] mt-[37px]">
                  <div class="flex justify-between items-center">
                    <div class="flex gap-[22px] items-center">
                      <p class="text-[20px] text-[#fbb403]">1</p>
                      <img src="/images/sample.png" alt="" class="w-[51px] h-[51px]" />
                      <div class="flex flex-col">
                        <p class="text-[20px] text-black">ash***@gmai....</p>
                        <p class="text-[16px] text-[#929292]">创建于 5 天前</p>
                      </div>
                    </div>
                    <div class="flex flex-col">
                      <p class="text-[20px] text-black">+1,124.55%</p>
                      <p class="text-[16px] text-[#929292]">4.99</p>
                    </div>
                  </div>
                  <div class="flex justify-between items-center">
                    <div class="flex gap-[22px] items-center">
                      <p class="text-[20px] text-[#fbb403]">2</p>
                      <img src="/images/sample.png" alt="" class="w-[51px] h-[51px]" />
                      <div class="flex flex-col">
                        <p class="text-[20px] text-black">ash***@gmai....</p>
                        <p class="text-[16px] text-[#929292]">创建于 5 天前</p>
                      </div>
                    </div>
                    <div class="flex flex-col">
                      <p class="text-[20px] text-black">+1,124.55%</p>
                      <p class="text-[16px] text-[#929292]">4.99</p>
                    </div>
                  </div>
                  <div class="flex justify-between items-center">
                    <div class="flex gap-[22px] items-center">
                      <p class="text-[20px] text-[#fbb403]">3</p>
                      <img src="/images/sample.png" alt="" class="w-[51px] h-[51px]" />
                      <div class="flex flex-col">
                        <p class="text-[20px] text-black">ash***@gmai....</p>
                        <p class="text-[16px] text-[#929292]">创建于 5 天前</p>
                      </div>
                    </div>
                    <div class="flex flex-col">
                      <p class="text-[20px] text-black">+1,124.55%</p>
                      <p class="text-[16px] text-[#929292]">4.99</p>
                    </div>
                  </div>
                  <div class="flex justify-between items-center">
                    <div class="flex gap-[22px] items-center">
                      <p class="text-[20px] text-black">4</p>
                      <img src="/images/sample.png" alt="" class="w-[51px] h-[51px]" />
                      <div class="flex flex-col">
                        <p class="text-[20px] text-black">ash***@gmai....</p>
                        <p class="text-[16px] text-[#929292]">创建于 5 天前</p>
                      </div>
                    </div>
                    <div class="flex flex-col">
                      <p class="text-[20px] text-black">+1,124.55%</p>
                      <p class="text-[16px] text-[#929292]">4.99</p>
                    </div>
                  </div>
                </div>
              </div>
              <div class="w-full">
                <div class="flex justify-between items-center">
                  <p class="text-[15px] text-[#929292]">排名</p>
                  <p class="text-[15px] text-[#929292]">年化收益率/投入金额 (USDT)</p>
                </div>
                <div class="flex flex-col gap-[37px] mt-[37px]">
                  <div class="flex justify-between items-center">
                    <div class="flex gap-[22px] items-center">
                      <p class="text-[20px] text-black">5</p>
                      <img src="/images/sample.png" alt="" class="w-[51px] h-[51px]" />
                      <div class="flex flex-col">
                        <p class="text-[20px] text-black">ash***@gmai....</p>
                        <p class="text-[16px] text-[#929292]">创建于 5 天前</p>
                      </div>
                    </div>
                    <div class="flex flex-col">
                      <p class="text-[20px] text-black">+1,124.55%</p>
                      <p class="text-[16px] text-[#929292]">4.99</p>
                    </div>
                  </div>
                  <div class="flex justify-between items-center">
                    <div class="flex gap-[22px] items-center">
                      <p class="text-[20px] text-black">6</p>
                      <img src="/images/sample.png" alt="" class="w-[51px] h-[51px]" />
                      <div class="flex flex-col">
                        <p class="text-[20px] text-black">ash***@gmai....</p>
                        <p class="text-[16px] text-[#929292]">创建于 5 天前</p>
                      </div>
                    </div>
                    <div class="flex flex-col">
                      <p class="text-[20px] text-black">+1,124.55%</p>
                      <p class="text-[16px] text-[#929292]">4.99</p>
                    </div>
                  </div>
                  <div class="flex justify-between items-center">
                    <div class="flex gap-[22px] items-center">
                      <p class="text-[20px] text-black">7</p>
                      <img src="/images/sample.png" alt="" class="w-[51px] h-[51px]" />
                      <div class="flex flex-col">
                        <p class="text-[20px] text-black">ash***@gmai....</p>
                        <p class="text-[16px] text-[#929292]">创建于 5 天前</p>
                      </div>
                    </div>
                    <div class="flex flex-col">
                      <p class="text-[20px] text-black">+1,124.55%</p>
                      <p class="text-[16px] text-[#929292]">4.99</p>
                    </div>
                  </div>
                  <div class="flex justify-between items-center">
                    <div class="flex gap-[22px] items-center">
                      <p class="text-[20px] text-black">8</p>
                      <img src="/images/sample.png" alt="" class="w-[51px] h-[51px]" />
                      <div class="flex flex-col">
                        <p class="text-[20px] text-black">ash***@gmai....</p>
                        <p class="text-[16px] text-[#929292]">创建于 5 天前</p>
                      </div>
                    </div>
                    <div class="flex flex-col">
                      <p class="text-[20px] text-black">+1,124.55%</p>
                      <p class="text-[16px] text-[#929292]">4.99</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="flex justify-center">
              <el-pagination background layout="prev, pager, next" :total="1000" />
            </div>
          </div>
        </div>
      </div>
      <div class="w-[40%]">
        <div class="border-[1px] border-[#f3f3f3] rounded-[20px] py-[34px] px-[37px]">
          <p class="text-[30px] font-[500]">
            {{ $t("message.discover.createStrategies") }}
          </p>
          <div class="mt-[31px] flex flex-col gap-[20px]">
            <div class="flex flex-col gap-[8px]">
              <p class="text-[15px] text-black">投资额</p>
              <div class="text-[#f3f3f3] py-[15px] px-[7px] rounded-[5px] flex justify-between items-center bg-[#f3f3f3]">
                <p class="text-[16px] text-[#929292]">≥ 27.98</p>
                <p class="text-[16px] text-black">USDT</p>
              </div>
              <div>
                <div class="flex justify-between items-center">
                  <div class="w-[10px] h-[10px] border-[1px] border-black rounded-full"></div>
                  <div class="w-[10px] h-[10px] border-[1px] border-[#929292] rounded-full"></div>
                  <div class="w-[10px] h-[10px] border-[1px] border-[#929292] rounded-full"></div>
                  <div class="w-[10px] h-[10px] border-[1px] border-[#929292] rounded-full"></div>
                  <div class="w-[10px] h-[10px] border-[1px] border-[#929292] rounded-full"></div>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-black">0</span>
                  <span class="text-[#929292]">100%</span>
                </div>
              </div>
              <p class="text-[14px] text-[#929292]">
                可用 <span class="text-black">0.0000 USDT</span> 
              </p>
            </div>
            <div class="w-full border-t border-[#f3f3f3]"></div>
            <div class="flex justify-between items-center">
              <p class="text-[15px] text-black">详细参数</p>
              <i class="pi pi-chevron-down text-[#929292]"></i>
            </div>
            <button class="w-full bg-black text-white py-[15px] rounded-full">
              {{ $t("message.discover.createStrategies") }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import candlestickChart from "@/components/candlestickChart.vue";
export default {
  name: "helpCenter",
  components: {
    candlestickChart,
  },
};
</script>
<style>
.el-button {
  background-color: black;
  color: #fff;
  border-radius: 50px;
}

.el-pagination.is-background .el-pager li {
  border-radius: 20px;
  background-color: transparent;
  color: black;
}

.el-pagination.is-background .el-pager li:hover {
  background-color: black;
}

.el-pagination.is-background .btn-next {
  background-color: transparent;
  color: black;
}

.el-pagination.is-background .btn-prev {
  background-color: transparent;
  color: black;
}
</style>
