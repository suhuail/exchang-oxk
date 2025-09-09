<template>
  <div>
    <div class="flex justify-between items-center">
      <div class="flex gap-[18px] items-center">
        <span
          v-for="(item, index) in strategyList"
          :key="index"
          :class="[
            'text-[22px] font-[500] text-[#929292] pb-[10px] cursor-pointer',
            activeStrategy === item.name
              ? 'text-white border-white border-b-[2px]'
              : '',
          ]"
          @click="handleStrategyClick(item.name)"
        >
          {{ item.label }}
        </span>
      </div>
      <i
        class="el-icon-warning-outline text-white cursor-pointer text-[34px]"
      ></i>
    </div>
    <div v-if="activeStrategy === 'strategy'" class="trading-square">
      <div class="flex gap-[18px] mt-[15px]">
        <span
          v-for="(item, index) in partList"
          :key="index"
          :class="[
            'text-[22px] font-[500] text-[#929292] pb-[10px] cursor-pointer',
            activePart === item.name
              ? 'text-white border-white border-b-[2px]'
              : '',
          ]"
          @click="handlePartClick(item.name)"
        >
          {{ item.label }}
        </span>
      </div>
      <div class="flex justify-between mt-[15px]">
        <div class="flex gap-[10px]">
          <el-select v-model="selectedCoin" class="w-[120px]">
            <el-option
              v-for="item in coins"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
          <el-select
            v-model="selectedSource"
            class="w-[100px]"
            :placeholder="$t('message.discover.strategySource')"
          >
            <el-option
              v-for="item in sources"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
          <el-select
            v-model="selectedPeriod"
            class="w-[120px]"
            :placeholder="$t('message.discover.runningDuration')"
          >
            <el-option
              v-for="item in periodList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
          <el-select
            v-model="selectedYieldRate"
            class="w-[120px]"
            :placeholder="$t('message.discover.yieldRate')"
          >
            <el-option
              v-for="item in yieldRateList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
          <el-select
            v-model="selectedMaximumRecession"
            class="w-[150px]"
            :placeholder="$t('message.discover.maximumRecession')"
          >
            <el-option
              v-for="item in maximumRecessionList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </div>
        <div class="flex gap-[10px]">
          <el-input
            v-model="input"
            :placeholder="$t('message.discover.searchTraderName')"
            class="w-[200px] custom-input"
          >
            <i slot="prefix" class="el-input__icon el-icon-search"></i>
          </el-input>
          <el-select v-model="selectedSort" class="w-[160px]">
            <el-option
              v-for="item in sortList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </div>
      </div>
      <div class="mt-[30px] mb-[40px]">
        <div
          v-if="data.length === 0"
          class="flex flex-col items-center mt-[60px]"
        >
          <img src="/images/nodata.png" alt="" class="w-[118px] h-[118px]" />
          <p class="text-[16px] text-white">
            {{ $t("message.discover.noCollectionStrategy") }}
          </p>
          <p class="text-[14px] text-[#929292]">
            {{ $t("message.discover.premiumStrategy") }}
          </p>
          <el-button
            type="primary"
            class="custom-button text-[16px] text-white"
          >
            {{ $t("message.discover.goShopping") }}
          </el-button>
        </div>
        <div v-else class="flex justify-between gap-[20px] flex-wrap">
          <div
            v-for="item in 6"
            :key="item"
            class="w-[488px] py-[30px] px-[20px] bg-[#121212] rounded-[20px]"
          >
            <div class="flex gap-[5px] items-center">
              <img
                src="/images/icons/sol-usdt.svg"
                alt="sol-usdt"
                class="w-[24px] h-[20px]"
              />
              <span class="text-[22px] text-white font-[500]"
                >SOLUSDT 永续</span
              >
            </div>
            <div class="flex justify-between items-center mt-[5px]">
              <div class="flex gap-[10px]">
                <span
                  class="py-[2px] px-[6px] rounded-[5px] bg-[#242424] text-[16px] text-white"
                  >合约马丁格尔</span
                >
                <span
                  class="py-[2px] px-[6px] rounded-[5px] bg-[#2D181E] text-[16px] text-[#E65372]"
                  >做空</span
                >
                <span
                  class="py-[2px] px-[6px] rounded-[5px] bg-[#2D181E] text-[16px] text-[#E65372]"
                  >20.00x</span
                >
              </div>
              <div class="flex">
                <i class="el-icon-user text-[20px] text-white"></i>
                <span class="text-[16px] text-white">2944</span>
              </div>
            </div>
            <div class="h-[20px] border-b-[1px] border-[#242424]"></div>
            <div class="mt-[20px] flex justify-between items-center">
              <div>
                <p class="text-[30px] font-[500] text-[#31bd65]">+127.08%</p>
                <p class="text-[14px] text-[#929292]">收益率</p>
              </div>
              <div>
                <!-- graph -->
              </div>
            </div>
            <div class="flex flex-col gap-[23px]">
              <div class="flex justify-between mt-[10px]">
                <div>
                  <p class="text-[15px] text-white">55 日0时 15分</p>
                  <p class="text-[14px] text-[#929292]">
                    {{ $t("message.discover.runningDuration") }}
                  </p>
                </div>
                <div>
                  <p class="text-[15px] text-white">11.04%</p>
                  <p class="text-[14px] text-[#929292]">
                    {{ $t("message.discover.maximumRecession") }}
                  </p>
                </div>
                <div>
                  <p class="text-[15px] text-white">613,964.76</p>
                  <p class="text-[14px] text-[#929292]">
                    {{ $t("message.discover.followOrderSize") + " (USDT)" }}
                  </p>
                </div>
              </div>
              <div class="flex justify-between">
                <div class="flex">
                  <img src="/images/sol.svg" alt="" class="w-[18px] h-[18px]" />
                  <span class="text-[13px] text-[#929292]">SOL/USDT</span>
                </div>
                <span class="text-[13px] text-[#929292]">分润 30%</span>
              </div>
              <div class="flex justify-between items-center">
                <div class="flex gap-[10px]">
                  <img
                    src="/images/sample.png"
                    alt=""
                    class="w-[28px] h-[28px]"
                  />
                  <span class="text-[16px] text-[#929292]">卡特琳娜</span>
                </div>
                <el-button
                  type="primary"
                  class="w-[190px] h-[46px] text-[16px] font-[500] text-[#eaecef] follow-button"
                >
                  {{ $t("message.discover.follow") }}
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="mt-[30px] mb-[30px] flex justify-center">
        <el-pagination layout="prev, pager, next" :total="1000"></el-pagination>
      </div>
    </div>
    <div v-else>
      <div class="flex justify-between items-center mt-[15px]">
        <div class="flex gap-[18px]">
          <span
            v-for="(item, index) in signalPartList"
            :key="index"
            :class="[
              'text-[22px] font-[500] text-[#929292] pb-[10px] cursor-pointer',
              activeSignalPart === item.name
                ? 'text-white border-white border-b-[2px]'
                : '',
            ]"
            @click="handleSignalPartClick(item.name)"
          >
            {{ item.label }}
          </span>
        </div>
        <el-select v-model="selectedSort" class="w-[160px]">
          <el-option
            v-for="item in sortList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
      </div>
      <div class="flex justify-between gap-[20px] flex-wrap mt-[20px]">
        <div
          v-for="item in 6"
          :key="item"
          class="w-[488px] py-[30px] px-[20px] bg-[#121212] rounded-[20px]"
        >
          <div class="flex gap-[5px] items-center">
            <img
              src="/images/sample.png"
              alt="sample"
              class="w-[52px] h-[52px]"
            />
            <div class="flex flex-col gap-[6px]">
              <p class="text-[22px] text-white font-[500]">[AM] Occultation</p>
              <p class="text-[13px] text-[#929292]">来自 AM Management</p>
            </div>
          </div>
          <div class="h-[20px] border-b-[1px] border-[#242424]"></div>
          <div class="mt-[20px]">
            <p class="text-[28px] font-[500] text-[#31bd65]">+572.08%</p>
            <p class="text-[13px] text-[#929292]">30 日回测年化收益率</p>
          </div>
          <div class="flex flex-col gap-[20px]">
            <div class="flex justify-between mt-[10px]">
              <div>
                <p class="text-[13px] text-white">68.34%</p>
                <p class="text-[13px] text-[#929292]">订阅者胜率</p>
              </div>
              <div>
                <p class="text-[13px] text-white">1,032.425.54</p>
                <p class="text-[13px] text-[#929292]">订阅资金规模(USDT)</p>
              </div>
            </div>
            <p class="text-[13px] text-[#929292] font-[500]">分润 20%</p>
            <div class="flex justify-between items-center">
              <div class="flex gap-[10px]">
                <i class="el-icon-user text-[20px] text-white"></i>
                <span class="text-[18px] text-white">41941</span>
              </div>
              <el-button
                type="primary"
                class="w-[190px] h-[46px] text-[16px] font-[500] text-[#eaecef] follow-button"
              >
                {{ $t("message.discover.subscribe") }}
              </el-button>
            </div>
          </div>
        </div>
      </div>
      <div class="mt-[30px] mb-[30px] flex justify-center">
        <el-pagination layout="prev, pager, next" :total="1000"></el-pagination>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "strategy",
  data() {
    return {
      selectedCoin: "",
      selectedSource: "",

      selectedSort: "comprehensiveSort",
      data: [],
      yieldRateList: [
        {
          value: "all",
          label: this.$t("message.discover.all"),
        },
        {
          value: "low",
          label: "0%-50%",
        },
        {
          value: "medium",
          label: "50%-100%",
        },
        {
          value: "high",
          label: "100%-200%",
        },
        {
          value: "more",
          label: ">200%",
        },
      ],
      selectedPeriod: "",
      selectedYieldRate: "",
      selectedMaximumRecession: "",
      sortList: [
        {
          value: "comprehensiveSort",
          label: this.$t("message.discover.comprehensiveSort"),
        },
        {
          value: "yieldRateFromHighToLow",
          label: this.$t("message.discover.yieldRateFromHighToLow"),
        },
        {
          value: "userNumberFromHighToLow",
          label: this.$t("message.discover.userNumberFromHighToLow"),
        },
        {
          value: "maximumRecessionFromLowToHigh",
          label: this.$t("message.discover.maximumRecessionFromLowToHigh"),
        },
      ],

      periodList: [
        {
          value: "0-1day",
          label: "0-1" + this.$t("message.discover.day"),
        },
        {
          value: "1-7day",
          label: "2-7 " + this.$t("message.discover.day"),
        },
        {
          value: "8-30day",
          label: "8-30 " + this.$t("message.discover.day"),
        },
        {
          value: "31-120day",
          label: "31-120 " + this.$t("message.discover.day"),
        },
        {
          value: ">120day",
          label: ">120 " + this.$t("message.discover.day"),
        },
      ],
      maximumRecessionList: [
        {
          value: "all",
          label: this.$t("message.discover.all"),
        },
        {
          value: "low",
          label: "0%-20%",
        },
        {
          value: "medium",
          label: "20%-40%",
        },
        {
          value: "high",
          label: "40%-60%",
        },
      ],
      strategyList: [
        {
          name: "strategy",
          label: this.$t("message.discover.strategySquare"),
        },
        {
          name: "signal",
          label: this.$t("message.discover.signalSquare"),
        },
      ],
      coins: [
        {
          value: "BTC",
          label: "BTC",
        },
        {
          value: "ETH",
          label: "ETH",
        },
      ],

      sources: [
        {
          value: "trader",
          label: this.$t("message.discover.trader"),
        },
        {
          value: "local",
          label: this.$t("message.discover.local"),
        },
      ],

      signalPartList: [
        {
          name: "all",
          label: this.$t("message.discover.all"),
        },
        {
          name: "profitSharing",
          label: this.$t("message.discover.profitSharing"),
        },
        {
          name: "monthlyFee",
          label: this.$t("message.discover.monthlyFee"),
        },
        {
          name: "free",
          label: this.$t("message.discover.free"),
        },
      ],
      activeStrategy: "strategy",
      activePart: "myCollection",
      activeSignalPart: "all",
      partList: [
        {
          name: "myCollection",
          label: this.$t("message.discover.myCollection"),
        },
        {
          name: "all",
          label: this.$t("message.discover.all"),
        },
        {
          name: "strategyFollow",
          label: this.$t("message.discover.strategyFollow"),
        },
        {
          name: "spotGrid",
          label: this.$t("message.discover.spotGrid"),
        },
        {
          name: "contractGrid",
          label: this.$t("message.discover.contractGrid"),
        },
        {
          name: "contractMartingale",
          label: this.$t("message.discover.contractMartingale"),
        },
        {
          name: "spotMartingale",
          label: this.$t("message.discover.spotMartingale"),
        },
        {
          name: "fixedInvestmentStrategy",
          label: this.$t("message.discover.fixedInvestmentStrategy"),
        },
        {
          name: "treasureCoin",
          label: this.$t("message.discover.treasureCoin"),
        },
      ],
    };
  },
  watch: {
    activePart(value) {
      if (value === "all") {
        this.data = ["sadf"];
      } else {
        this.data = [];
      }
    },
    activeStrategy(value) {
      this.$emit("update:activeStrategy", value);
    },
  },
  methods: {
    handleSignalPartClick(value) {
      this.activeSignalPart = value;
    },
    handlePartClick(value) {
      this.activePart = value;
    },

    handleStrategyClick(value) {
      this.activeStrategy = value;
    },
  },
};
</script>

<style>
.trading-square .el-input__inner {
  background-color: #1a1a1a;
  color: white;
}
.trading-square .el-select-dropdown__wrap.el-scrollbar__wrap {
  background-color: #1a1a1a;
  border: 1px solid white;
}
.trading-square .el-select-dropdown__item.selected {
  color: white;
}

.trading-square .el-select-dropdown__item.hover,
.trading-square .el-select-dropdown__item:hover {
  background-color: black;
}

.custom-button {
  background-color: #1a1a1a;
  color: white;
  border-radius: 30px;
  font-size: 20px;
}
.follow-button {
  background-color: #242424;
  color: white;
  border-radius: 30px;
  font-size: 20px;
}
</style>
