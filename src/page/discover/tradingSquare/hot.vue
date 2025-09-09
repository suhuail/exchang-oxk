<template>
  <div class="flex flex-col gap-[100px]">
    <!-- 智能套利  -->
    <div>
      <div class="flex gap-[5px] text-[38px]/[49px] items-center">
        <p class="text-white">
          {{ $t("message.discover.intelligentArbitrage") }}
        </p>
        <i class="el-icon-arrow-right text-[#929292]"></i>
      </div>
      <p class="text-[22px]/[31px] text-[#929292] mt-[10px]">
        {{ $t("message.discover.intelligentArbitrageText") }}
      </p>
      <div class="mt-[42px] flex justify-between flex-wrap gap-[15px]">
        <div
          v-for="(item, index) in 3"
          :key="index"
          class="w-[31%] px-[40px] py-[45px] bg-[#121212] rounded-[30px]"
        >
          <div class="flex gap-[22px]">
            <img src="/images/icons/btc.svg" alt="" class="w-[40px] h-[40px]" />
            <p class="text-[28px]/[36px] text-white">BTC/USDT</p>
          </div>
          <p class="text-[16px] text-[#929292] mt-[5px]">
            {{ $t("message.discover.annualizedYield") }}
          </p>
          <p class="text-[34px]/[44px] text-[#31BD65]">+17.41%</p>
          <div class="flex justify-between">
            <div class="text-[16px]/[21px]">
              <p class="text-[#929292]">
                {{ $t("message.discover.orderSize") }}
              </p>
              <p class="text-white">937,244.78</p>
            </div>
            <div class="text-[16px]/[21px]">
              <p class="text-[#929292]">
                {{ $t("message.discover.maximumRecession") }}
              </p>
              <p class="text-white">0.08%</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="flex gap-[100px]">
      <!-- 宽幅震荡网格  -->
      <div class="w-1/2">
        <div class="flex gap-[5px] text-[38px]/[49px] items-center">
          <p class="text-white">
            {{ $t("message.discover.widerAmplitudeGrid") }}
          </p>
          <i class="el-icon-arrow-right text-[#929292]"></i>
        </div>
        <p class="text-[22px]/[31px] text-[#929292] mt-[10px]">
          {{ $t("message.discover.widerAmplitudeGridText") }}
        </p>
        <div class="flex items-center">
          <img src="/images/three-dot.svg" alt="" class="w-[15px] h-[12px]" />
          <span class="text-[18px] text-[#929292] ml-[10px]">{{
            $t("message.discover.aggressive")
          }}</span>
          <div
            class="border-l-[2px] border-[#929292] flex items-center pl-[30px] ml-[30px]"
          >
            <img src="/images/sol.svg" alt="" class="w-[23px] h-[23px]" />
            <span class="text-[18px] text-[#929292] ml-[10px]"
              >49241{{ $t("message.discover.userNumber") }}</span
            >
          </div>
        </div>
        <div class="mt-[64px] flex flex-col gap-[54px]">
          <div
            v-for="(item, index) in 3"
            :key="index"
            class="flex justify-between items-center"
          >
            <div class="flex gap-[15px] items-center">
              <img
                src="/images/icons/btc.svg"
                alt=""
                class="w-[40px] h-[40px]"
              />
              <div>
                <p class="text-[28px]/[36px] text-white">BTC震荡抄波段</p>
                <p class="text-[16px] text-[#929292] mt-[5px]">
                  {{ $t("message.discover.annualizedYield") }}
                  <span class="text-[#31BD65] mr-[5px]">+17.41%</span>
                  |
                  <i class="el-icon-user text-white ml-[5px]"></i>
                  <span class="ml-2">16570</span>
                </p>
              </div>
            </div>
            <el-button type="primary" class="white-button w-[120px]">{{
              $t("message.discover.create")
            }}</el-button>
          </div>
        </div>
      </div>
      <!-- 现货马丁格尔  -->
      <div class="w-1/2">
        <div class="flex gap-[5px] text-[38px]/[49px] items-center">
          <p class="text-white">
            {{ $t("message.discover.spotMartingale") }}
          </p>
          <i class="el-icon-arrow-right text-[#929292]"></i>
        </div>
        <p class="text-[22px]/[31px] text-[#929292] mt-[10px]">
          {{ $t("message.discover.spotMartingaleText") }}
        </p>
        <div class="flex items-center">
          <img src="/images/three-dot.svg" alt="" class="w-[15px] h-[12px]" />
          <span class="text-[18px] text-[#929292] ml-[10px]">{{
            $t("message.discover.stable")
          }}</span>
          <div
            class="border-l-[2px] border-[#929292] flex items-center pl-[30px] ml-[30px]"
          >
            <img src="/images/sol.svg" alt="" class="w-[23px] h-[23px]" />
            <span class="text-[18px] text-[#929292] ml-[10px]">
              532 {{ $t("message.discover.userNumber") }}</span
            >
          </div>
        </div>
        <div class="mt-[64px] flex flex-col gap-[54px]">
          <div
            v-for="(item, index) in 3"
            :key="index"
            class="flex justify-between items-center"
          >
            <div class="flex gap-[15px] items-center">
              <img
                src="/images/icons/btc.svg"
                alt=""
                class="w-[40px] h-[40px]"
              />
              <div>
                <p class="text-[28px]/[36px] text-white">BTC/USDT</p>
                <p class="text-[16px] text-[#929292] mt-[5px]">
                  {{ $t("message.discover.annualizedYield") }}
                  <span class="text-[#31BD65] mr-[5px]">+126.3%</span>
                  |
                  <i class="el-icon-user text-white ml-[5px]"></i>
                  <span class="ml-2">16570</span>
                </p>
              </div>
            </div>
            <el-button type="primary" class="white-button w-[120px]">{{
              $t("message.discover.create")
            }}</el-button>
          </div>
        </div>
      </div>
    </div>
    <!-- 天地网格 -->
    <div>
      <div class="flex gap-[5px] text-[38px]/[49px] items-center">
        <p class="text-white">
          {{ $t("message.discover.tiandiGrid") }}
        </p>
        <i class="el-icon-arrow-right text-[#929292]"></i>
      </div>
      <div class="text-[22px]/[31px] text-[#929292] mt-[10px] flex gap-[10px]">
        <span>{{ $t("message.discover.tiandiGridText") }}</span>
        <span>|</span>
        <div class="flex items-center">
          <img
            src="/images/three-dot.svg"
            alt=""
            class="w-[15px] h-[12px] mr-2"
          />
          <span>{{ $t("message.discover.equilibrium") }}</span>
        </div>
        <span>|</span>
        <div class="flex items-center">
          <img
            src="/images/icons/btc.svg"
            alt=""
            class="w-[23px] h-[23px] mr-2"
          />
          <span>3 分钟前加仓 137.391 USDT</span>
        </div>
      </div>
      <div class="mt-[42px] flex justify-between flex-wrap gap-[15px]">
        <div
          v-for="(item, index) in 3"
          :key="index"
          class="w-[31%] px-[40px] py-[45px] bg-[#121212] rounded-[30px]"
        >
          <div class="flex gap-[22px]">
            <img src="/images/icons/btc.svg" alt="" class="w-[40px] h-[40px]" />
            <p class="text-[28px]/[36px] text-white">经典BTC天地单</p>
          </div>
          <p class="text-[16px] text-[#929292] mt-[5px]">
            {{ $t("message.discover.annualizedYield") }}
          </p>
          <p class="text-[34px]/[44px] text-[#31BD65]">+82.57%</p>
          <div class="flex justify-between">
            <div class="text-[16px]/[21px]">
              <p class="text-[#929292]">
                {{ $t("message.discover.orderSize") }}
              </p>
              <p class="text-white">3,187,238.07</p>
            </div>
            <div class="text-[16px]/[21px]">
              <p class="text-[#929292]">
                {{ $t("message.discover.userNumber") }}
              </p>
              <p class="text-white">16570</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- 长线屯市网格 -->
    <div>
      <div class="flex gap-[5px] text-[38px]/[49px] items-center">
        <p class="text-white">
          {{ $t("message.discover.global") }}
        </p>
        <i class="el-icon-arrow-right text-[#929292]"></i>
      </div>
      <div class="text-[22px]/[31px] text-[#929292] mt-[10px] flex gap-[10px]">
        <span>{{ $t("message.discover.globalText") }}</span>
        <span>|</span>
        <div class="flex items-center">
          <img
            src="/images/three-dot.svg"
            alt=""
            class="w-[15px] h-[12px] mr-2"
          />
          <span>{{ $t("message.discover.equilibrium") }}</span>
        </div>
        <span>|</span>
        <div class="flex items-center">
          <i class="el-icon-user text-white mr-2"></i>
          <span>3,142 使用人数</span>
        </div>
      </div>
      <div class="mt-[42px] flex justify-between flex-wrap gap-[15px]">
        <div
          v-for="(item, index) in 3"
          :key="index"
          class="w-[31%] px-[40px] py-[45px] bg-[#121212] rounded-[30px]"
        >
          <div class="flex gap-[22px]">
            <img src="/images/icons/btc.svg" alt="" class="w-[40px] h-[40px]" />
            <p class="text-[28px]/[36px] text-white">ETH/BTC双币波段</p>
          </div>
          <p class="text-[16px] text-[#929292] mt-[5px]">
            {{ $t("message.discover.annualizedYield") }}
          </p>
          <p class="text-[34px]/[44px] text-[#31BD65]">+23.67%</p>
          <div class="flex justify-between">
            <div class="text-[16px]/[21px]">
              <p class="text-[#929292]">
                {{ $t("message.discover.orderSize") }}
              </p>
              <p class="text-white">960,510.95</p>
            </div>
            <div class="text-[16px]/[21px]">
              <p class="text-[#929292]">
                {{ $t("message.discover.userNumber") }}
              </p>
              <p class="text-white">16570</p>
            </div>
          </div>
          <div
            class="border-t-[1px] border-[#ffffff88] mt-[10px] pt-[10px] flex text-[#929292] text-[16px] gap-[5px]"
          >
            <img src="/images/group.png" alt="" class="w-[20px] h-[15px]" />
            ETH是市值第二的数字货币，其出现大力推动了web3行业的发展，包括DeFi、GameFi和热门的NFT市场:
          </div>
        </div>
      </div>
    </div>
    <div class="flex gap-[100px]">
      <!-- 宽幅震荡网格  -->
      <div class="w-1/2">
        <div class="flex gap-[5px] text-[38px]/[49px] items-center">
          <p class="text-white">
            {{ $t("message.discover.contractTrader") }}
          </p>
          <i class="el-icon-arrow-right text-[#929292]"></i>
        </div>
        <p class="text-[22px]/[31px] text-[#929292] mt-[10px]">
          {{ $t("message.discover.contractTraderText") }}
        </p>
        <div class="flex items-center">
          <img src="/images/three-dot.svg" alt="" class="w-[15px] h-[12px]" />
          <span class="text-[18px] text-[#929292] ml-[10px]">{{
            $t("message.discover.aggressive")
          }}</span>
          <div
            class="border-l-[2px] border-[#929292] flex items-center pl-[30px] ml-[30px]"
          >
            <i class="el-icon-user text-white mr-2"></i>
            <span class="text-[18px] text-[#929292] ml-[10px]"
              >0
              {{ $t("message.discover.minutesBeforeAddPosition") }}
              93.37 USDT</span
            >
          </div>
        </div>
        <div class="mt-[64px] flex flex-col gap-[54px] pb-[100px]">
          <div
            v-for="(item, index) in 5"
            :key="index"
            class="flex justify-between items-center"
          >
            <div class="flex gap-[15px] items-center">
              <div
                class="w-[60px] h-[60px] rounded-full bg-[#31BD65] flex items-center justify-center text-[#ffffff] text-[28px]"
              >
                华
              </div>
              <div>
                <p class="text-[28px]/[36px] text-white">
                  华尔街浪姐
                  <span class="text-[#31BD65] text-[14px]">做多 2.55x</span>
                </p>
                <p class="text-[16px] text-[#929292] mt-[5px]">
                  {{ $t("message.discover.annualizedYield") }}
                  <span class="text-[#31BD65] mr-[5px]">+17.41%</span>
                  |
                  <i class="el-icon-user text-white ml-[5px]"></i>
                  <span class="ml-2">16570</span>
                </p>
              </div>
            </div>
            <el-button type="primary" class="white-button w-[120px]">{{
              $t("message.discover.view")
            }}</el-button>
          </div>
        </div>
      </div>
      <!-- 现货交易员  -->
      <div class="w-1/2">
        <div class="flex gap-[5px] text-[38px]/[49px] items-center">
          <p class="text-white">
            {{ $t("message.discover.spotTrader") }}
          </p>
          <i class="el-icon-arrow-right text-[#929292]"></i>
        </div>
        <p class="text-[22px]/[31px] text-[#929292] mt-[10px]">
          {{ $t("message.discover.spotTraderText") }}
        </p>
        <div class="flex items-center">
          <img src="/images/three-dot.svg" alt="" class="w-[15px] h-[12px]" />
          <span class="text-[18px] text-[#929292] ml-[10px]">{{
            $t("message.discover.aggressive")
          }}</span>
          <div
            class="border-l-[2px] border-[#929292] flex items-center pl-[30px] ml-[30px]"
          >
            <div class="w-[23px] h-[23px] rounded-full bg-[#22D0D1]"></div>
            <span class="text-[18px] text-[#929292] ml-[10px]"
              >4
              {{ $t("message.discover.minutesBeforeAddPosition") }}
              4,64 USDT</span
            >
          </div>
        </div>
        <div class="mt-[64px] flex flex-col gap-[54px] pb-[100px]">
          <div v-for="(item, index) in 3" :key="index">
            <div class="flex justify-between items-center">
              <div class="flex gap-[15px] items-center">
                <div
                  class="w-[60px] h-[60px] rounded-full bg-[#22D0D1] flex items-center justify-center text-[#ffffff] text-[28px]"
                >
                  高
                </div>
                <div>
                  <p class="text-[28px]/[36px] text-white">高悦悦</p>
                  <p class="text-[16px] text-[#929292] mt-[5px]">
                    {{ $t("message.discover.annualizedYield") }}
                    <span class="text-[#31BD65] mr-[5px]">+176.41%</span>
                    |
                    <i class="el-icon-user text-white ml-[5px]"></i>
                    <span class="ml-2">290</span>
                  </p>
                </div>
              </div>
              <el-button type="primary" class="white-button w-[120px]">{{
                $t("message.discover.view")
              }}</el-button>
            </div>
            <p class="text-[16px] text-[#929292] mt-[10px]">
              {{ $t("message.discover.assetDistribution") }}
            </p>
            <div class="w-full h-[4px] bg-[#1e1e1e] mt-[10px]">
              <div class="w-[70%] h-[4px] bg-[#B9F547]"></div>
            </div>
            <div class="flex items-center mt-[10px]">
              <div class="w-[70%] text-[16px] text-[#929292]">
                <i
                  class="el-icon-user text-white mr-[5px] border-[2px] border-[#929292] rounded-full"
                ></i>
                <span>SUI</span>
              </div>
              <div class="text-[16px] text-[#929292] flex">
                <i
                  v-for="(item, index) in 3"
                  :key="index"
                  class="el-icon-user text-white mr-[-4px] border-[2px] border-[#929292] rounded-full"
                ></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "hot",
};
</script>
