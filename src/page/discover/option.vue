<template>
  <div class="mt-10">
    <div class="flex justify-between items-center">
      <div class="flex gap-10 items-center">
        <div class="flex items-center gap-[15px]">
          <span
            v-for="(item, index) in options"
            :key="item.value"
            class="text-[16px]/[22px] cursor-pointer p-2"
            :class="
              currency === index
                ? 'bg-black text-white'
                : 'bg-[#f3f3f3] text-[#929292]'
            "
            @click="currency = index"
            >{{ item.label }}</span
          >
        </div>
        <div class="flex gap-[5px]">
          <div
            v-for="(item, index) in coinList"
            :key="item.name"
            class="text-[16px]/[22px] cursor-pointer p-2 text-[#929292]"
            :class="{ 'text-black': activeIndex === index ? 'active' : '' }"
            @click="handleClick(index)"
          >
            <p>{{ item }}</p>
          </div>
        </div>
      </div>
    </div>
    <el-table :data="tableData" class="mt-[20px]">
      <el-table-column
        v-for="column in columns"
        :key="column.prop"
        :width="column.width"
        :prop="column.prop"
        :label="column.label"
      >
        <template v-slot="scope" v-if="column.prop === 'name'">
          <div class="flex items-center gap-[5px]">
            <i class="el-icon-star-on text-[20px] text-[#D9D9D9]"></i>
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
</template>
<script>
export default {
  data() {
    return {
      activeIndex: 0,
      currency: 0,
      filter: 0,
      options: [
        {
          value: "BTC",
          label: "BTC",
        },
        {
          value: "ETH",
          label: "ETH",
        },
      ],
      columns: [
        {
          prop: "name",
          label: this.$t("message.discover.name"),
          width: 200,
        },
        {
          prop: "latestPrice",
          label: this.$t("message.discover.latestPrice"),
          width: 150,
        },
        {
          prop: "change",
          label: this.$t("message.discover.change"),
        },
        {
          prop: "hourMinimum",
          label: this.$t("message.discover.24hourMinimum"),
        },
        {
          prop: "hourMaximum",
          label: this.$t("message.discover.24hourMaximum"),
        },
        {
          prop: "positionVolume",
          label: this.$t("message.discover.positionVolume"),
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
      ],

      tableData: [
        {
          name: "BTCUSD-20250926-20000-C",
          latestPrice: "10000",
          change: 10,
          marketValue: "10000",
          description: "比特币",
          hourMinimum: "10000",
          hourMaximum: "10000",
          positionVolume: "16.79亿 USDT",
          hourVolume: "16.79亿 USDT",
          hourTurnover: "$93.20亿",
        },
      ],
      coinList: [
        "20250315",
        "20250316",
        "20250317",
        "20250318",
        "20250319",
        "20250320",
        "20250321",
        "20250322",
        "20250323",
        "20250324",
        "20250325",
        "20250326",
        "20250327",
        "20250328",
        "20250329",
        "20250330",
        "20250331",
      ],
    };
  },
  name: "option",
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
