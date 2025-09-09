<template>
  <div class="mt-10">
    <div class="flex gap-10 items-center">
      <span class="text-[16px]/[22px] text-[#929292]">计价货币</span>
      <el-select v-model="value" placeholder="请选择" class="w-[100px]">
        <el-option
          v-for="item in options"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
      <div
        v-for="(item, index) in coinList"
        :key="item.name"
        class="square"
        :class="{ active: activeIndex === index ? 'active' : '' }"
        @click="handleClick(index)"
      >
        <p>{{ item.name }}</p>
      </div>
    </div>
    <el-table :data="tableData" class="mt-[20px]">
      <el-table-column
        v-for="column in columns"
        :key="column.prop"
        :prop="column.prop"
        :label="column.label"
      >
        <template v-slot="scope" v-if="column.prop === 'name'">
          <div class="flex items-center gap-[5px]">
            <i class="el-icon-star-on text-[20px] text-[#D9D9D9]"></i>
            <span class="text-[16px]/[22px] text-black">
              {{ scope.row["name"] }}
            </span>
            <span
              class="bg-[#fef3e9] text-[#F38837] text-[12px]/[17px] px-[5px] py-[2px]"
              >10x</span
            >
          </div>
        </template>
        <template v-else-if="column.prop === 'latestPrice'" v-slot="scope">
          <p class="text-[16px]/[22px] text-black">
            {{ scope.row[column.prop] }}
          </p>
          <p class="text-[16px]/[22px] text-[#929292]">
            ${{ scope.row[column.prop] }}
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
      value: "USDT",
      options: [
        {
          value: "USDT",
          label: "USDT",
        },
        {
          value: "USDC",
          label: "USDC",
        },
        {
          value: "BTC",
          label: "BTC",
        },
      ],
      columns: [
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
          prop: "hourMinimum",
          label: this.$t("message.discover.24hourMinimum"),
        },
        {
          prop: "hourMaximum",
          label: this.$t("message.discover.24hourMaximum"),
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
          name: "BTC/USDT",
          latestPrice: "10000",
          change: 10,
          marketValue: "10000",
          description: "比特币",
          hourMinimum: "10000",
          hourMaximum: "10000",
          hourVolume: "10000",
          hourTurnover: "10000",
        },
      ],

      coinList: [
        {
          name: this.$t("message.discover.all"),
        },
        {
          name: this.$t("message.discover.mainstreamCoin"),
        },
        {
          name: this.$t("message.discover.newCoin"),
        },
        {
          name: this.$t("message.discover.artificialIntelligence"),
        },
        {
          name: "Solana",
        },
        {
          name: "RWA",
        },
        {
          name: "Meme",
        },
        {
          name: "DeFi",
        },
        {
          name: "Layer 1",
        },
        {
          name: this.$t("message.discover.gameCoin"),
        },
        {
          name: "DePIN",
        },
      ],
    };
  },
  name: "spotTrading",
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
