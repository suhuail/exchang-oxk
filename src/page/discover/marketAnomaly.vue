<template>
  <div class="py-[20px]">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-[20px]">
        <span class="text-[16px]/[22px] text-[#929292]">{{
          this.$t("message.discover.opportunity")
        }}</span>
        <span>&gt;</span>
        <span class="text-[16px]/[22px] text-black">{{
          this.$t("message.discover.marketAnomaly")
        }}</span>
      </div>
      <div class="w-[360px]">
        <el-input
          :placeholder="$t('message.discover.searchCommonQuestions')"
          v-model="input"
        >
          <i slot="prefix" class="el-input__icon el-icon-search"></i>
        </el-input>
      </div>
    </div>
    <div class="mt-[10px] flex flex-col gap-[16px]">
      <p class="text-[30px]/[42px] text-black font-[500]">
        {{ tabList.find((item) => item.value === activeListIndex).title }}
      </p>
      <p class="text-[16px]/[22px] text-black">
        {{ tabList.find((item) => item.value === activeListIndex).description }}
      </p>
    </div>
    <div class="mt-[25px] flex justify-between">
      <div class="flex gap-[15px]">
        <div
          v-for="item in tabList"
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
      <div class="w-[200px]">
        <el-input :placeholder="$t('message.discover.search')" v-model="search">
          <i slot="prefix" class="el-input__icon el-icon-search"></i>
        </el-input>
      </div>
    </div>
    <el-table :data="tableData" class="mt-[20px]">
      <el-table-column
        v-for="(column, index) in tabList.find(
          (item) => item.value === activeListIndex
        ).tableColumns"
        :key="index"
        :width="column.width"
        :prop="column.prop"
        :label="column.label"
        :sortable="column.sortable"
      >
        <template v-slot="scope" v-if="column.prop === 'coinPair'">
          <div class="flex items-center gap-[5px]">
            <span class="text-[16px]/[22px] text-black">
              {{ scope.row["coinPair"] }}
            </span>
          </div>
        </template>

        <template v-else-if="column.prop === 'data'" v-slot="scope">
          <span
            class="text-[16px]/[22px] text-[#31BD65]"
            :class="{ 'text-[#FF5555]': scope.row[column.prop] < 0 }"
            >{{ scope.row[column.prop] > 0 ? "+" : ""
            }}{{ scope.row[column.prop] }}%</span
          >
        </template>
        <template v-else-if="column.prop === 'fiveMinRise'" v-slot="scope">
          <span
            class="text-[16px]/[22px] text-[#31BD65]"
            :class="{ 'text-[#FF5555]': scope.row[column.prop] < 0 }"
            >{{ scope.row[column.prop] > 0 ? "+" : ""
            }}{{ scope.row[column.prop] }}%</span
          >
        </template>
        <template v-else-if="column.prop === 'anomalyPrice'" v-slot="scope">
          <div>
            <p class="text-[17px]/[25px] text-black">
              {{ scope.row[column.prop] }}
            </p>
            <p class="text-[15px]/[22px] text-[#929292]">
              ${{ scope.row[column.prop] }}
            </p>
          </div>
        </template>
        <template v-else-if="column.prop === 'newHighPrice'" v-slot="scope">
          <div>
            <p class="text-[17px]/[25px] text-black">
              {{ scope.row[column.prop] }}
            </p>
            <p class="text-[15px]/[22px] text-[#929292]">
              ${{ scope.row[column.prop] }}
            </p>
          </div>
        </template>
        <template v-else-if="column.prop === 'rise'" v-slot="scope">
          <span
            class="text-[16px]/[22px] text-[#31BD65]"
            :class="{ 'text-[#FF5555]': scope.row[column.prop] < 0 }"
            >{{ scope.row[column.prop] > 0 ? "+" : ""
            }}{{ scope.row[column.prop] }}%</span
          >
        </template>
        <template v-else-if="column.prop === 'averagePrice'" v-slot="scope">
          <div>
            <p class="text-[17px]/[25px] text-black">
              {{ scope.row[column.prop] }}
            </p>
            <p class="text-[15px]/[22px] text-[#929292]">
              ${{ scope.row[column.prop] }}
            </p>
          </div>
        </template>
        <template v-else-if="column.prop === 'operation'">
          <span class="text-[16px]/[22px] text-black">
            {{ $t("message.discover.Kline") }}
          </span>
          <span
            class="text-[16px]/[22px] text-black border-l-[1px] border-[#D9D9D9] ml-[8px] pl-[12px]"
          >
            {{ $t("message.discover.trading") }}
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
</template>
<script>
export default {
  name: "marketAnomaly",
  computed: {
    columnsForAll() {
      return [
        {
          label: this.$t("message.discover.coinPair"),
          prop: "coinPair",
        },
        {
          label: this.$t("message.discover.anomalyTime"),
          prop: "anomalyTime",
        },
        {
          label: this.$t("message.discover.anomalyType"),
          prop: "anomalyType",
        },
        {
          label: this.$t("message.discover.anomalyPrice"),
          prop: "anomalyPrice",
        },
        {
          label: this.$t("message.discover.data"),
          prop: "data",
        },
        {
          label: this.$t("message.discover.operation"),
          prop: "operation",
        },
      ];
    },
    columnsForFiveMinRise() {
      return [
        {
          label: this.$t("message.discover.coinPair"),
          prop: "coinPair",
        },
        {
          label: this.$t("message.discover.anomalyTime"),
          prop: "anomalyTime",
        },
        {
          label: this.$t("message.discover.anomalyPrice"),
          prop: "anomalyPrice",
        },
        {
          label: this.$t("message.discover.fiveMinRise"),
          prop: "fiveMinRise",
        },
        {
          label: this.$t("message.discover.operation"),
          prop: "operation",
        },
      ];
    },
    columnsForLargeBuy() {
      return [
        {
          label: this.$t("message.discover.coinPair"),
          prop: "coinPair",
        },
        {
          label: this.$t("message.discover.anomalyTime"),
          prop: "anomalyTime",
        },
        {
          label: this.$t("message.discover.averagePrice"),
          prop: "averagePrice",
        },
        {
          label: this.$t("message.discover.turnover"),
          prop: "turnover",
        },
        {
          label: this.$t("message.discover.turnoverAmount"),
          prop: "turnoverAmount",
        },
        {
          label: this.$t("message.discover.operation"),
          prop: "operation",
        },
      ];
    },
    columnsForAnomalyRise() {
      return [
        {
          label: this.$t("message.discover.coinPair"),
          prop: "coinPair",
        },
        {
          label: this.$t("message.discover.anomalyTime"),
          prop: "anomalyTime",
        },
        {
          label: this.$t("message.discover.newHighPrice"),
          prop: "newHighPrice",
        },
        {
          label: this.$t("message.discover.rise"),
          prop: "rise",
        },
        {
          label: this.$t("message.discover.operation"),
          prop: "operation",
        },
      ];
    },
    tabList() {
      return [
        {
          label: this.$t("message.discover.all"),
          value: "all",
          tableColumns: this.columnsForAll,
          title: this.$t("message.discover.marketAnomaly"),
          description: this.$t("message.discover.marketAnomalyText"),
        },
        {
          label: this.$t("message.discover.fiveMinRise"),
          value: "fiveMinRise",
          tableColumns: this.columnsForFiveMinRise,
          title: this.$t("message.discover.fiveMinRise"),
          description: this.$t("message.discover.fiveMinRiseText"),
        },
        {
          label: this.$t("message.discover.fiveMinFall"),
          value: "fiveMinFall",
          tableColumns: this.columnsForFiveMinRise,
          title: this.$t("message.discover.fiveMinFall"),
          description: this.$t("message.discover.fiveMinFallText"),
        },
        {
          label: this.$t("message.discover.largeBuy"),
          value: "largeBuy",
          tableColumns: this.columnsForLargeBuy,
          title: this.$t("message.discover.largeBuy"),
          description: this.$t("message.discover.largeBuyText"),
        },
        {
          label: this.$t("message.discover.largeSell"),
          value: "largeSell",
          tableColumns: this.columnsForLargeBuy,
          title: this.$t("message.discover.largeSell"),
          description: this.$t("message.discover.largeSellText"),
        },
        {
          label: this.$t("message.discover.anomalyRise"),
          value: "anomalyRise",
          tableColumns: this.columnsForAnomalyRise,
          title: this.$t("message.discover.anomalyRise"),
          description: this.$t("message.discover.anomalyRiseText"),
        },
        {
          label: this.$t("message.discover.anomalyFall"),
          value: "anomalyFall",
          tableColumns: this.columnsForAll,
          title: this.$t("message.discover.anomalyFall"),
          description: this.$t("message.discover.anomalyFallText"),
        },
      ];
    },
  },
  data() {
    return {
      input: "",
      activeListIndex: "all",
      search: "",
      tableData: [
        {
          coinPair: "LAYER/USDT",
          anomalyTime: "04/26  19:18",
          anomalyType: "5 分钟跌幅",
          anomalyPrice: 2.911,
          averagePrice: 2.911,
          turnover: 2.911,
          turnoverAmount: 2.911,
          newHighPrice: 2.911,
          rise: 9.84,
          fiveMinRise: 9.84,
          data: -6.23,
        },
      ],
    };
  },
};
</script>
