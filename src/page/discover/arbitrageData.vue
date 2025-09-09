<template>
  <div class="mt-10">
    <div class="flex justify-between items-center">
      <div class="flex gap-[15px] items-center">
        <div
          v-for="(item, index) in coinList"
          :key="item.name"
          class="square"
          :class="{ active: activeIndex === index ? 'active' : '' }"
          @click="handleClick(index)"
        >
          <p>{{ item.name }}</p>
        </div>
        <div
          class="flex items-center gap-[15px] border-l-[1px] border-solid border-[#929292] pl-[15px]"
        >
          <span
            class="text-[16px]/[22px] text-[#929292] cursor-pointer"
            :class="{ 'text-black': currency === 0 }"
            @click="currency = 0"
            >USDT {{ $t("message.discover.standard") }}</span
          >
          <span
            class="text-[16px]/[22px] text-[#929292] cursor-pointer"
            :class="{ 'text-black': currency === 1 }"
            @click="currency = 1"
            >USDC {{ $t("message.discover.standard") }}</span
          >
          <span
            class="text-[16px]/[22px] text-[#929292] cursor-pointer"
            :class="{ 'text-black': currency === 2 }"
            @click="currency = 2"
            >{{
              $t("message.discover.currency") + $t("message.discover.standard")
            }}</span
          >
        </div>
      </div>
      <div class="flex items-center gap-[15px]">
        <el-select
          v-model="value"
          placeholder="Select"
          class="w-[217px] bg-[#f3f3f3]"
        >
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </div>
    </div>
    <el-table
      :data="activeIndex === 0 ? tableDataForRate : tableDataForPrice"
      class="mt-[20px]"
    >
      <el-table-column
        v-for="column in activeIndex === 0 ? columnsForRate : columnsForPrice"
        :key="column.prop"
        :width="column.width"
        :prop="column.prop"
        :label="column.label"
      >
        <template v-slot="scope" v-if="column.prop === 'coin'">
          <div class="flex items-center gap-[5px]">
            <img
              src="/images/icons/btc.svg"
              alt="coin"
              class="w-[35px] h-[35px]"
            />
            <span class="text-[16px]/[22px] text-black">
              {{ scope.row["coin"] }}
            </span>
          </div>
        </template>
        <template
          v-else-if="column.prop === 'arbitrageCombination'"
          v-slot="scope"
        >
          <div class="text-[16px]/[22px] text-black">
            <span
              class="bg-[#EDF8EF] text-[#2EBD85] p-[5px] font-[500] text-[12px]"
              >{{ $t("message.discover.buy") }}</span
            >
            {{ scope.row["buy"] }}
          </div>
          <div class="text-[16px]/[22px] text-black">
            <span
              class="bg-[#FEEDF1] text-[#E65372] p-[5px] font-[500] text-[12px]"
              >{{ $t("message.discover.sell") }}</span
            >
            {{ scope.row["sell"] }}
          </div>
        </template>
        <template v-else-if="column.prop === 'referenceYear'" v-slot="scope">
          <span
            class="text-[16px]/[22px]"
            :class="
              scope.row[column.prop] < 0 ? 'text-[#FF5555]' : 'text-[#2EBD85]'
            "
          >
            {{ scope.row[column.prop] > 0 ? "+" : ""
            }}{{ scope.row[column.prop] }}%
          </span>
        </template>
        <template v-else-if="column.prop === 'priceRate'" v-slot="scope">
          <span
            class="text-[16px]/[22px]"
            :class="
              scope.row[column.prop] < 0 ? 'text-[#FF5555]' : 'text-[#2EBD85]'
            "
          >
            {{ scope.row[column.prop] }}%
          </span>
        </template>
        <template
          v-else-if="column.prop === 'expectedMaximumDuration'"
          v-slot="scope"
        >
          <span class="text-[16px]/[22px] text-black">
            {{ scope.row[column.prop] }} {{ $t("message.discover.day") }}
          </span>
        </template>
        <template
          v-else-if="column.prop === 'sevenDayPriceRateTrend'"
          v-slot="scope"
        >
          <span class="text-[16px]/[22px] text-black">
            <echart-for-trend
              :ratio="scope.row[column.prop]"
              :currentHeight="'60px'"
              :currentWidth="'160px'"
            />
          </span>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>
<script>
export default {
  components: {
    EchartForTrend: () => import("@/components/echartForTrend.vue"),
  },
  data() {
    return {
      activeIndex: 0,
      currency: 0,
      filter: 0,
      value: "perpetual",
      options: [
        {
          value: "perpetual",
          label: "期-现",
        },
        {
          value: "price",
          label: "价差",
        },
        {
          value: "rate",
          label: "费率",
        },
      ],
      columnsForRate: [
        {
          prop: "coin",
          label: this.$t("message.discover.coin"),
        },
        {
          prop: "arbitrageCombination",
          label: this.$t("message.discover.arbitrageCombination"),
        },
        {
          prop: "profit",
          label:
            this.$t("message.discover.3day") +
            this.$t("message.discover.ten-thousand") +
            this.$t("message.discover.profit"),
        },
        {
          prop: "referenceYear",
          label: this.$t("message.discover.referenceYear"),
        },
        {
          prop: "recent3dayRate",
          label: this.$t("message.discover.recent3dayRate"),
        },
        {
          prop: "priceRate",
          label: this.$t("message.discover.priceRate"),
        },
        {
          prop: "positionValue",
          label: this.$t("message.discover.positionValue"),
        },
        {
          prop: "distanceToSettlement",
          label: this.$t("message.discover.distanceToSettlement"),
        },
      ],

      columnsForPrice: [
        {
          prop: "coin",
          label: this.$t("message.discover.coin"),
        },
        {
          prop: "arbitrageCombination",
          label: this.$t("message.discover.arbitrageCombination"),
          width: 200,
        },
        {
          prop: "profit",
          label:
            this.$t("message.discover.ten-thousand") +
            this.$t("message.discover.profit"),
        },
        {
          prop: "referenceYear",
          label: this.$t("message.discover.referenceYear"),
        },
        {
          prop: "expectedMaximumDuration",
          label: this.$t("message.discover.expectedMaximumDuration"),
        },
        {
          prop: "priceRate",
          label: this.$t("message.discover.priceRate"),
        },
        {
          prop: "positionValue",
          label: this.$t("message.discover.positionValue"),
        },
        {
          prop: "sevenDayPriceRateTrend",
          label: this.$t("message.discover.7dayPriceRateTrend"),
        },
      ],

      tableDataForRate: [
        {
          coin: "BTC/USDT",
          arbitrageCombination: "BTC/USDT",
          profit: 368.04,
          referenceYear: 6.85,
          recent3dayRate: -68.34,
          priceRate: -0.198,
          positionValue: "6,017.97万",
          distanceToSettlement: "6小时",
          buy: "IOST/USDT",
          sell: "IOST/USDT 永续",
        },
      ],

      tableDataForPrice: [
        {
          coin: "BTC/USDT",
          arbitrageCombination: "BTC/USDT",
          profit: 368.04,
          referenceYear: 6.85,
          expectedMaximumDuration: 195,
          priceRate: 3.98,
          positionValue: "6,017.97万",
          buy: "BTCUSDT-26SEP25",
          sevenDayPriceRateTrend: 4,
          sell: "BTCUSDT",
        },
      ],

      coinList: [
        {
          name: this.$t("message.discover.rateArbitrage"),
        },
        {
          name: this.$t("message.discover.priceArbitrage"),
        },
      ],
    };
  },
  name: "arbitrageData",
  methods: {
    handleClick(index) {
      this.activeIndex = index;
    },
  },
};
</script>

<style scoped>
.mt-10 {
  margin-top: 10px;
}

.mt-20 {
  margin-top: 20px;
}

.gap-10 {
  gap: 10px;
}

.square {
  padding: 8px;
  background-color: #f3f3f3;
  border-radius: 4px;
  color: #929292;
  cursor: pointer;
}

.active {
  background-color: #000;
  color: #fff;
}

.title {
  font-size: 32px;
  font-weight: 400;
  color: #000;
}

.content {
  font-size: 18px;
  font-weight: 400;
  color: #929292;
}
</style>
