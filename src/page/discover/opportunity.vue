<template>
  <div>
    <coinStatus></coinStatus>
    <div class="flex justify-between h-[220px] mt-[25px] py-[5px]">
      <div class="flex flex-col justify-between h-full">
        <div>
          <p class="text-[72px]/[101px] font-[500] text-black">
            {{ $t("message.discover.opportunity") }}
          </p>
          <p class="text-[24px]/[34px] text-[#929292]">
            {{ $t("message.discover.opportunityText") }}
          </p>
        </div>
        <div class="flex gap-[10px]">
          <div
            class="flex gap-[3px] bg-[#f3f3f3] p-[2px] rounded-[10px] w-[160px]"
          >
            <span
              class="text-[16px]/[22px] py-[6px] px-[22px] cursor-pointer rounded-[10px]"
              :class="{ 'text-black bg-white': activeIndex === 0 }"
              @click="activeIndex = 0"
              >{{ $t("message.discover.overview") }}</span
            >
            <span
              class="text-[16px]/[22px] py-[6px] px-[22px] cursor-pointer rounded-[10px]"
              :class="{ 'text-black bg-white': activeIndex === 1 }"
              @click="activeIndex = 1"
              >{{ $t("message.discover.detail") }}</span
            >
          </div>
          <el-select v-model="value" class="w-[100px]">
            <el-option
              v-for="item in coins"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </div>
      </div>
      <div
        class="w-[620px] h-full px-[27px] py-[41px] bg-[#F3F3F3] flex justify-between items-center rounded-[20px]"
      >
        <div class="flex flex-col gap-[12px]">
          <p class="text-[32px]/[45px] text-black">
            {{ $t("message.discover.createStrategy") }}
          </p>
          <p class="text-[18px]">
            {{ $t("message.discover.freeCombination") }}
          </p>
        </div>
        <img src="/images/money.png" alt="" class="w-[120px] h-[120px]" />
      </div>
    </div>
    <div
      v-if="activeIndex === 0"
      class="mt-[10px] flex flex-wrap justify-between gap-[10px]"
    >
      <div
        v-for="item in 10"
        :key="item"
        class="w-[450px] border-[1px] border-[#F3F3F3] py-[20px] px-[18px] flex flex-col gap-[42px]"
      >
        <div class="flex justify-between items-center">
          <div class="flex items-center gap-[4px] text-[24px]">
            <img
              src="/images/icons/btc.svg"
              alt=""
              class="w-[30px] h-[30px]"
            />{{ $t("message.discover.hotList") }}
          </div>
          <div class="text-[18px]/[25px] text-black">
            {{ $t("message.discover.update") }} &gt;
          </div>
        </div>
        <table class="w-full">
          <thead class="text-[16px]/[22px] font-thin text-[#929292]">
            <th class="w-[32px] pb-[16px]"></th>
            <th class="font-[400] text-left pb-[16px]">
              {{ $t("message.discover.coinPair") }}
            </th>
            <th class="text-right font-[400] pb-[16px]">
              {{ $t("message.discover.latestPrice") }}
            </th>
            <th class="font-[400] text-right pb-[16px]">
              {{ $t("message.discover.change") }}
            </th>
          </thead>
          <tbody>
            <tr v-for="item in 7" :key="item" class="h-[40px]">
              <td>{{ item }}</td>
              <td class="text-[17px]">
                <div class="flex items-center gap-[5px]">
                  <img
                    src="/images/icons/btc.svg"
                    alt=""
                    class="w-[30px] h-[30px]"
                  />
                  <span>BTC/USDT</span>
                </div>
              </td>
              <td class="text-right">
                <p class="text-[19px]/[29px] font-[400]">80,387.6</p>
                <p class="text-[17px]/[25px] text-[#929292]">¥582,150.3</p>
              </td>
              <td class="text-[#FF5555] text-right">-0.81%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-if="activeIndex === 1">
      <div class="flex gap-[15px]">
        <div
          v-for="item in list"
          :key="item.value"
          class="p-[8px] text-[18px]/[25px] cursor-pointer rounded-[4px]"
          :class="
            activeListIndex === item.value
              ? 'text-white bg-black'
              : 'bg-[#F3F3F3] text-[#929292]'
          "
          @click="activeListIndex = item.value"
        >
          {{ item.label }}
        </div>
      </div>
      <p class="text-[18px]/[25px] mt-[10px] text-[#929292]">
        {{ list.find((item) => item.value === activeListIndex).description }}
      </p>
      <div class="flex gap-[5px] mt-[15px]">
        <el-select
          v-if="list.find((item) => item.value === activeListIndex).plate"
          v-model="selectedPlate"
          placeholder="请选择"
          class="w-[120px]"
        >
          <el-option
            v-for="item in plates"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
        <el-select
          v-if="list.find((item) => item.value === activeListIndex).market"
          v-model="selectedMarket"
          placeholder="请选择"
          class="w-[120px]"
        >
          <el-option
            v-for="item in markets"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>

        <el-select
          v-if="list.find((item) => item.value === activeListIndex).today"
          v-model="selectedToday"
          placeholder="请选择"
          class="w-[120px]"
        >
          <el-option
            v-for="item in riseList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>

        <el-select
          v-if="list.find((item) => item.value === activeListIndex).turnover"
          v-model="selectedTurnover"
          placeholder="请选择"
          class="w-[120px]"
        >
          <el-option
            v-for="item in turnoverList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </div>
      <el-table :data="tableData">
        <el-table-column
          v-for="(column, index) in list.find(
            (item) => item.value === activeListIndex
          ).tableColumns"
          :key="index"
          :width="column.width"
          :prop="column.prop"
          :label="column.label"
          :sortable="column.sortable"
        >
          <template v-slot="scope" v-if="column.prop === 'no'">
            <div class="flex items-center gap-[5px]">
              <i
                class="el-icon-star-on text-[20px] text-[#D9D9D9]"
                :class="{ 'text-[#FBB403]': scope.row['activated'] }"
              ></i>
              <span>{{ index + 1 }}</span>
            </div>
          </template>
          <template v-slot="scope" v-else-if="column.prop === 'name'">
            <div class="flex items-center gap-[5px]">
              <span class="text-[16px]/[22px] text-black">
                {{ scope.row["name"] }}
              </span>
            </div>
          </template>
          <template v-else-if="column.prop === 'latestPrice'" v-slot="scope">
            <p class="text-[16px]/[22px] text-black">
              {{ scope.row[column.prop] }}
            </p>
          </template>
          <template v-else-if="column.prop === 'date'" v-slot="scope">
            <span>{{ formatDate(scope.row[column.prop]) }}</span>
          </template>
          <template v-else-if="column.prop === 'change'" v-slot="scope">
            <span
              class="text-[16px]/[22px] text-[#31BD65]"
              :class="{ 'text-[#FF5555]': scope.row[column.prop] < 0 }"
              >{{ scope.row[column.prop] > 0 ? "+" : "-"
              }}{{ scope.row[column.prop] }}%</span
            >
          </template>
          <template v-else-if="column.prop === 'operation'">
            <span class="text-[16px]/[22px] text-black">
              {{ $t("message.discover.Kline") }}
            </span>
            <span
              class="text-[16px]/[22px] text-black border-l-[1px] border-[#D9D9D9] ml-[8px] pl-[12px]"
            >
              {{ $t("message.discover.flashSwap") }}
            </span>
          </template>
          <template v-else v-slot="scope">
            <span class="text-[16px]/[22px] text-black">
              {{ scope.row[column.prop] }}
            </span>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>
<script>
import moment from "moment";
export default {
  components: {
    coinStatus: () => import("@/components/coinStatus.vue"),
  },

  name: "opportunity",

  computed: {
    columnsForCommon() {
      return [
        { prop: "no", label: "#", width: "70" },
        {
          prop: "name",
          label: this.$t("message.discover.name"),
        },
        {
          prop: "latestPrice",
          label: this.$t("message.discover.latestPrice"),
        },
        {
          prop: "change",
          label: this.$t("message.discover.change"),
        },
        {
          prop: "hourVolume",
          label: this.$t("message.discover.24hourVolume"),
        },
        {
          prop: "hourTurnover",
          label: this.$t("message.discover.todayTurnover"),
        },
        {
          prop: "operation",
          label: this.$t("message.discover.operation"),
        },
      ];
    },
    columnsForTurnoverList() {
      return [
        { prop: "no", label: "#", width: "70" },
        {
          prop: "name",
          label: this.$t("message.discover.name"),
        },
        {
          prop: "hourTurnover",
          label: this.$t("message.discover.todayTurnover"),
        },
        {
          prop: "latestPrice",
          label: this.$t("message.discover.latestPrice"),
        },
        {
          prop: "change",
          label: this.$t("message.discover.change"),
        },
        {
          prop: "hourVolume",
          label: this.$t("message.discover.24hourVolume"),
        },

        {
          prop: "operation",
          label: this.$t("message.discover.operation"),
        },
      ];
    },
    columsForNewCoinList() {
      return [
        { prop: "no", label: "#", width: "70" },
        {
          prop: "name",
          label: this.$t("message.discover.name"),
        },
        {
          prop: "date",
          label: this.$t("message.discover.date"),
        },
        {
          prop: "latestPrice",
          label: this.$t("message.discover.latestPrice"),
        },
        {
          prop: "change",
          label: this.$t("message.discover.change"),
        },
        {
          prop: "hourVolume",
          label: this.$t("message.discover.24hourVolume"),
        },
        {
          prop: "hourTurnover",
          label: this.$t("message.discover.todayTurnover"),
        },
        {
          prop: "operation",
          label: this.$t("message.discover.operation"),
        },
      ];
    },
    columsForMarketList() {
      return [
        { prop: "no", label: "#", width: "70" },
        {
          prop: "name",
          label: this.$t("message.discover.name"),
        },
        {
          prop: "outstanding",
          label: this.$t("message.discover.outstanding"),
        },
        {
          prop: "latestPrice",
          label: this.$t("message.discover.latestPrice"),
        },
        {
          prop: "change",
          label: this.$t("message.discover.change"),
        },
        {
          prop: "hourVolume",
          label: this.$t("message.discover.24hourVolume"),
        },
        {
          prop: "hourTurnover",
          label: this.$t("message.discover.todayTurnover"),
        },
        {
          prop: "operation",
          label: this.$t("message.discover.operation"),
        },
      ];
    },
    list() {
      return [
        {
          value: "hotList",
          label: this.$t("message.discover.hotList"),
          description: this.$t("message.discover.hotListDescription"),
          plate: true,
          market: true,
          tableColumns: this.columnsForCommon,
        },
        {
          value: "riseList",
          label: this.$t("message.discover.riseList"),
          description: this.$t("message.discover.riseListDescription"),
          plate: true,
          market: true,
          today: true,
          tableColumns: this.columnsForCommon,
        },
        {
          value: "fallList",
          label: this.$t("message.discover.fallList"),
          description: this.$t("message.discover.fallListDescription"),
          plate: true,
          market: true,
          today: true,
          tableColumns: this.columnsForCommon,
        },
        {
          value: "newCoinList",
          label: this.$t("message.discover.newCoinList"),
          description: this.$t("message.discover.newCoinListDescription"),
          tableColumns: this.columsForNewCoinList,
        },
        {
          value: "rocketList",
          label: this.$t("message.discover.rocketList"),
          description: this.$t("message.discover.rocketListDescription"),
          tableColumns: this.columnsForCommon,
          plate: true,
          market: true,
        },
        {
          value: "marketValueList",
          label: this.$t("message.discover.marketValueList"),
          description: this.$t("message.discover.marketValueListDescription"),
          tableColumns: this.columsForMarketList,
          plate: true,
          market: true,
        },
        {
          value: "turnoverList",
          label: this.$t("message.discover.turnoverList"),
          tableColumns: this.columnsForTurnoverList,
          plate: true,
          market: true,
          turnover: true,
        },
      ];
    },
  },
  data() {
    return {
      activeIndex: 0,
      activeListIndex: "hotList",
      value: "usdt",
      selectedPlate: "allPlate",
      selectedMarket: "allMarketValue",
      selectedToday: "todayRise",
      selectedTurnover: "todayTurnover",
      tableData: [
        {
          no: 1,
          activated: true,
          name: "BTC/USDT",
          latestPrice: "10000",
          change: 10,
          hourVolume: "10000",
          hourTurnover: "10000",
          date: new Date(),
          outstanding: "$1.66万亿",
        },
      ],
      plates: [
        {
          value: "allPlate",
          label: this.$t("message.discover.allPlate"),
        },
      ],
      markets: [
        {
          value: "allMarketValue",
          label: this.$t("message.discover.allMarketValue"),
        },
      ],

      riseList: [
        {
          value: "todayRise",
          label: this.$t("message.discover.todayRise"),
        },
        {
          value: "fiveMinRise",
          label: this.$t("message.discover.fiveMinRise"),
        },
        {
          value: "oneHourRise",
          label: this.$t("message.discover.oneHourRise"),
        },
        {
          value: "oneWeekRise",
          label: this.$t("message.discover.oneWeekRise"),
        },
        {
          value: "oneMonthRise",
          label: this.$t("message.discover.oneMonthRise"),
        },
      ],
      turnoverList: [
        {
          value: "todayTurnover",
          label: this.$t("message.discover.todayTurnover"),
        },
        {
          value: "fiveMinTurnover",
          label: this.$t("message.discover.fiveMinTurnover"),
        },
        {
          value: "oneHourTurnover",
          label: this.$t("message.discover.oneHourTurnover"),
        },
        {
          value: "oneWeekTurnover",
          label: this.$t("message.discover.oneWeekTurnover"),
        },
        {
          value: "oneMonthTurnover",
          label: this.$t("message.discover.oneMonthTurnover"),
        },
      ],
      coins: [
        {
          value: "usdt",
          label: "USDT",
        },
        {
          value: "usdc",
          label: "USDC",
        },
        {
          value: "crypto",
          label: "Crypto",
        },
      ],
    };
  },
  methods: {
    formatDate(date) {
      return moment(new Date(date)).format("yyyy/MM/DD"); // "2024/02/25"
    },
  },
};
</script>
